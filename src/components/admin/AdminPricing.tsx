import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { usePricing } from '@/hooks/usePricing';
import { Loader2 } from 'lucide-react';

export function AdminPricing() {
  const { pricing, isLoading } = usePricing();

  if (isLoading) {
    return <div className="flex justify-center py-8"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pricing Table</CardTitle>
        <CardDescription>Manage subscription prices (AED)</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Pet Type</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Price (AED)</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pricing.map((p) => (
              <TableRow key={p.id}>
                <TableCell className="capitalize">{p.pet_type}</TableCell>
                <TableCell>{p.tier_duration_months} months</TableCell>
                <TableCell>{p.price_aed} AED</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
