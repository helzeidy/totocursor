import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface PricingTier {
  id: string;
  pet_type: 'cat' | 'dog';
  tier_duration_months: number;
  price_aed: number;
  active: boolean;
}

export function usePricing() {
  const {
    data: pricing = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ['pricing'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('pricing')
        .select('*')
        .eq('active', true)
        .order('tier_duration_months', { ascending: true });

      if (error) throw error;
      return (data || []).map(p => ({
        ...p,
        price_aed: Number(p.price_aed),
      })) as PricingTier[];
    },
  });

  const getPriceForTier = (petType: 'cat' | 'dog', months: number): number | null => {
    const tier = pricing.find(
      p => p.pet_type === petType && p.tier_duration_months === months
    );
    return tier?.price_aed ?? null;
  };

  const getCatPricing = () => pricing.filter(p => p.pet_type === 'cat');
  const getDogPricing = () => pricing.filter(p => p.pet_type === 'dog');

  return {
    pricing,
    isLoading,
    error,
    getPriceForTier,
    getCatPricing,
    getDogPricing,
  };
}
