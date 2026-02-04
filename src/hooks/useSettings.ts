import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { differenceInDays, parseISO } from 'date-fns';

export function useSettings() {
  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data, error } = await supabase.from('settings').select('*');

      if (error) throw error;

      // Convert to key-value object
      const settingsMap: Record<string, any> = {};
      data?.forEach(s => {
        settingsMap[s.key] = s.value;
      });

      return settingsMap;
    },
  });

  const cutoffDays = settings?.cutoff_days ?? 3;

  const isWithinCutoff = (nextDispatchDate: string): boolean => {
    const dispatchDate = parseISO(nextDispatchDate);
    const today = new Date();
    const daysUntilDispatch = differenceInDays(dispatchDate, today);
    return daysUntilDispatch <= cutoffDays;
  };

  return {
    settings,
    isLoading,
    cutoffDays,
    isWithinCutoff,
  };
}
