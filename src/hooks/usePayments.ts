import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export interface Payment {
  id: string;
  user_id: string;
  subscription_id: string | null;
  amount_aed: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  provider: string;
  provider_ref: string | null;
  created_at: string;
}

export interface Receipt {
  id: string;
  payment_id: string;
  receipt_number: string;
  issued_at: string;
}

interface CreatePaymentInput {
  subscription_id: string;
  amount_aed: number;
}

export function usePayments(userId?: string) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const {
    data: payments = [],
    isLoading,
  } = useQuery({
    queryKey: ['payments', userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return (data || []).map(p => ({
        ...p,
        amount_aed: Number(p.amount_aed),
      })) as Payment[];
    },
    enabled: !!userId,
  });

  const processPayment = useMutation({
    mutationFn: async (input: CreatePaymentInput) => {
      if (!userId) throw new Error('No user ID');

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Create payment record
      const { data: payment, error: paymentError } = await supabase
        .from('payments')
        .insert({
          user_id: userId,
          subscription_id: input.subscription_id,
          amount_aed: input.amount_aed,
          status: 'completed',
          provider: 'test',
          provider_ref: `TEST-${Date.now()}`,
        })
        .select()
        .single();

      if (paymentError) throw paymentError;

      // Generate receipt number
      const receiptNumber = `TB-${Date.now().toString(36).toUpperCase()}`;

      // Create receipt
      const { data: receipt, error: receiptError } = await supabase
        .from('receipts')
        .insert({
          payment_id: payment.id,
          receipt_number: receiptNumber,
        })
        .select()
        .single();

      if (receiptError) throw receiptError;

      return { payment, receipt };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments', userId] });
      queryClient.invalidateQueries({ queryKey: ['receipts', userId] });
    },
    onError: (error: any) => {
      toast({
        title: 'Payment failed',
        description: error.message,
        variant: 'destructive',
      });
    },
  });

  return {
    payments,
    isLoading,
    processPayment,
  };
}

export function useReceipts(userId?: string) {
  const { data: receipts = [], isLoading } = useQuery({
    queryKey: ['receipts', userId],
    queryFn: async () => {
      if (!userId) return [];

      const { data, error } = await supabase
        .from('receipts')
        .select(`
          *,
          payment:payments(*)
        `)
        .order('issued_at', { ascending: false });

      if (error) throw error;
      return data as (Receipt & { payment: Payment })[];
    },
    enabled: !!userId,
  });

  return { receipts, isLoading };
}
