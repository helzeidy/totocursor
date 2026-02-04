import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { MAX_PETS_PER_USER } from '@/lib/constants';

export interface Pet {
  id: string;
  user_id: string;
  name: string;
  pet_type: 'cat' | 'dog';
  age_group: 'kitten' | 'puppy' | 'adult' | 'senior';
  allergies: string[];
  things_to_avoid: string[];
  preference_swap_note: string | null;
  pending_changes: Record<string, any> | null;
  created_at: string;
  updated_at: string;
}

interface CreatePetInput {
  name: string;
  pet_type: 'cat' | 'dog';
  age_group: 'kitten' | 'puppy' | 'adult' | 'senior';
  allergies?: string[];
  things_to_avoid?: string[];
  preference_swap_note?: string;
}

interface UpdatePetInput extends Partial<CreatePetInput> {
  id: string;
}

export function usePets(userId?: string) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    data: pets = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['pets', userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      return (data || []).map(pet => ({
        ...pet,
        allergies: Array.isArray(pet.allergies) ? pet.allergies : [],
        things_to_avoid: Array.isArray(pet.things_to_avoid) ? pet.things_to_avoid : [],
      })) as Pet[];
    },
    enabled: !!userId,
  });

  const canAddPet = pets.length < MAX_PETS_PER_USER;

  const createPet = useMutation({
    mutationFn: async (input: CreatePetInput) => {
      if (!userId) throw new Error('No user ID');

      const { data, error } = await supabase
        .from('pets')
        .insert({
          user_id: userId,
          name: input.name,
          pet_type: input.pet_type,
          age_group: input.age_group,
          allergies: input.allergies || [],
          things_to_avoid: input.things_to_avoid || [],
          preference_swap_note: input.preference_swap_note || null,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets', userId] });
      toast({
        title: 'Pet added',
        description: 'Your pet has been added successfully!',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to add pet',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const updatePet = useMutation({
    mutationFn: async ({ id, ...updates }: UpdatePetInput) => {
      const { data, error } = await supabase
        .from('pets')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets', userId] });
      toast({
        title: 'Pet updated',
        description: 'Your pet profile has been updated.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Update failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const deletePet = useMutation({
    mutationFn: async (petId: string) => {
      const { error } = await supabase.from('pets').delete().eq('id', petId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pets', userId] });
      toast({
        title: 'Pet removed',
        description: 'Your pet has been removed from your account.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Delete failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  return {
    pets,
    isLoading,
    error,
    canAddPet,
    createPet,
    updatePet,
    deletePet,
  };
}

export function usePet(petId?: string) {
  const { data: pet, isLoading } = useQuery({
    queryKey: ['pet', petId],
    queryFn: async () => {
      if (!petId) return null;

      const { data, error } = await supabase
        .from('pets')
        .select('*')
        .eq('id', petId)
        .single();

      if (error) throw error;
      return {
        ...data,
        allergies: Array.isArray(data.allergies) ? data.allergies : [],
        things_to_avoid: Array.isArray(data.things_to_avoid) ? data.things_to_avoid : [],
      } as Pet;
    },
    enabled: !!petId,
  });

  return { pet, isLoading };
}
