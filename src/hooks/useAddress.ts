import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Address {
  id: string;
  user_id: string;
  mobile_number: string;
  emirate: string;
  area: string;
  building: string;
  apartment_number: string;
  created_at: string;
  updated_at: string;
}

interface AddressInput {
  mobile_number: string;
  emirate: string;
  area: string;
  building: string;
  apartment_number: string;
}

export function useAddress(userId?: string) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    data: address,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['address', userId],
    queryFn: async () => {
      if (!userId) return null;

      const { data, error } = await supabase
        .from('addresses')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (error) throw error;
      return data as Address | null;
    },
    enabled: !!userId,
  });

  const upsertAddress = useMutation({
    mutationFn: async (input: AddressInput) => {
      if (!userId) throw new Error('No user ID');

      // Check if address exists
      const { data: existing } = await supabase
        .from('addresses')
        .select('id')
        .eq('user_id', userId)
        .maybeSingle();

      if (existing) {
        // Update existing
        const { data, error } = await supabase
          .from('addresses')
          .update(input)
          .eq('user_id', userId)
          .select()
          .single();

        if (error) throw error;
        return data;
      } else {
        // Insert new
        const { data, error } = await supabase
          .from('addresses')
          .insert({ ...input, user_id: userId })
          .select()
          .single();

        if (error) throw error;
        return data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['address', userId] });
      toast({
        title: 'Address saved',
        description: 'Your delivery address has been updated.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Save failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  return {
    address,
    isLoading,
    error,
    upsertAddress,
    hasAddress: !!address,
  };
}
