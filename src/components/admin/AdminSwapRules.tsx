import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Loader2 } from 'lucide-react';

export function AdminSwapRules() {
  const { data: rules = [], isLoading } = useQuery({
    queryKey: ['swap-rules'],
    queryFn: async () => {
      const { data, error } = await supabase.from('swap_rules').select('*').order('exclusion_key');
      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Swap Rules</CardTitle>
        <CardDescription>Exclusion preferences and fulfillment notes</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Exclusion Key</TableHead>
              <TableHead>Fulfillment Note</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((rule: any) => (
              <TableRow key={rule.id}>
                <TableCell className="font-medium">{rule.exclusion_key}</TableCell>
                <TableCell>{rule.fulfillment_note}</TableCell>
                <TableCell>
                  <Badge variant={rule.active ? 'default' : 'outline'}>
                    {rule.active ? 'Active' : 'Inactive'}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
