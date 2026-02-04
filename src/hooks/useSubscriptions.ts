import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { addMonths, format } from 'date-fns';

export interface Subscription {
  id: string;
  pet_id: string;
  user_id: string;
  tier_duration_months: number;
  price_paid_aed: number;
  status: 'active' | 'cancelled' | 'expired';
  start_date: string;
  end_date: string;
  next_dispatch_date: string;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionWithPet extends Subscription {
  pet: {
    id: string;
    name: string;
    pet_type: 'cat' | 'dog';
  };
}

interface CreateSubscriptionInput {
  pet_id: string;
  tier_duration_months: number;
  price_paid_aed: number;
}

export function useSubscriptions(userId?: string) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    data: subscriptions = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['subscriptions', userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('subscriptions')
        .select(`
          *,
          pet:pets(id, name, pet_type)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data || []).map(s => ({
        ...s,
        price_paid_aed: Number(s.price_paid_aed),
      })) as SubscriptionWithPet[];
    },
    enabled: !!userId,
  });

  const activeSubscriptions = subscriptions.filter(s => s.status === 'active');

  const createSubscription = useMutation({
    mutationFn: async (input: CreateSubscriptionInput) => {
      if (!userId) throw new Error('No user ID');

      const startDate = new Date();
      const endDate = addMonths(startDate, input.tier_duration_months);
      
      // Next dispatch is 1st of next month
      const nextMonth = addMonths(startDate, 1);
      const nextDispatch = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1);

      const { data, error } = await supabase
        .from('subscriptions')
        .insert({
          pet_id: input.pet_id,
          user_id: userId,
          tier_duration_months: input.tier_duration_months,
          price_paid_aed: input.price_paid_aed,
          start_date: format(startDate, 'yyyy-MM-dd'),
          end_date: format(endDate, 'yyyy-MM-dd'),
          next_dispatch_date: format(nextDispatch, 'yyyy-MM-dd'),
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions', userId] });
    },
    onError: (error: any) => {
      toast({
        title: 'Subscription failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const cancelSubscription = useMutation({
    mutationFn: async (subscriptionId: string) => {
      const { data, error } = await supabase
        .from('subscriptions')
        .update({ status: 'cancelled' })
        .eq('id', subscriptionId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions', userId] });
      toast({
        title: 'Subscription cancelled',
        description: 'Your subscription will remain active until the end date.',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Cancellation failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  const getSubscriptionForPet = (petId: string) => {
    return subscriptions.find(s => s.pet_id === petId && s.status === 'active');
  };

  return {
    subscriptions,
    activeSubscriptions,
    isLoading,
    error,
    createSubscription,
    cancelSubscription,
    getSubscriptionForPet,
  };
}

export function useSubscription(subscriptionId?: string) {
  const { data: subscription, isLoading } = useQuery({
    queryKey: ['subscription', subscriptionId],
    queryFn: async () => {
      if (!subscriptionId) return null;

      const { data, error } = await supabase
        .from('subscriptions')
        .select(`
          *,
          pet:pets(id, name, pet_type)
        `)
        .eq('id', subscriptionId)
        .single();

      if (error) throw error;
      return {
        ...data,
        price_paid_aed: Number(data.price_paid_aed),
      } as SubscriptionWithPet;
    },
    enabled: !!subscriptionId,
  });

  return { subscription, isLoading };
}
