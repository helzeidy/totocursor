import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useSettings } from '@/hooks/useSettings';

export function AdminSettings() {
  const { cutoffDays } = useSettings();

  return (
    <Card>
      <CardHeader>
        <CardTitle>System Settings</CardTitle>
        <CardDescription>Configure system parameters</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center p-4 rounded-lg bg-muted/50">
          <div>
            <p className="font-medium">Cutoff Days</p>
            <p className="text-sm text-muted-foreground">Days before dispatch when changes lock</p>
          </div>
          <div className="text-2xl font-bold">{cutoffDays}</div>
        </div>
      </CardContent>
    </Card>
  );
}
