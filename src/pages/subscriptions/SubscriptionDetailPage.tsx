import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useSubscription, useSubscriptions } from '@/hooks/useSubscriptions';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft, Loader2, Calendar, Package, CreditCard, AlertTriangle } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function SubscriptionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subscription, isLoading } = useSubscription(id);
  const { cancelSubscription } = useSubscriptions(user?.id);

  if (isLoading || !subscription) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const handleCancel = async () => {
    await cancelSubscription.mutateAsync(subscription.id);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="secondary" className="bg-success/10 text-success">Active</Badge>;
      case 'cancelled':
        return <Badge variant="secondary" className="bg-warning/10 text-warning">Cancelled</Badge>;
      case 'expired':
        return <Badge variant="outline">Expired</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const petEmoji = subscription.pet?.pet_type === 'cat' ? '🐱' : '🐕';

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate('/subscriptions')}
        className="-ml-2"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Subscriptions
      </Button>

      {/* Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="text-5xl">{petEmoji}</div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{subscription.pet?.name}'s Subscription</h1>
              <div className="flex items-center gap-2 mt-1">
                {getStatusBadge(subscription.status)}
                <span className="text-muted-foreground">
                  {subscription.tier_duration_months} month plan
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cancelled Warning */}
      {subscription.status === 'cancelled' && (
        <Card className="border-warning bg-warning/5">
          <CardContent className="p-4 flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Subscription Cancelled</p>
              <p className="text-sm text-muted-foreground">
                This subscription is cancelled but remains active until {format(parseISO(subscription.end_date), 'MMMM d, yyyy')}.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Details */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <CreditCard className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Amount Paid</p>
                <p className="font-semibold">{subscription.price_paid_aed} AED</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-accent/10">
                <Calendar className="h-4 w-4 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-semibold">{subscription.tier_duration_months} months</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-success/10">
                <Calendar className="h-4 w-4 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Start Date</p>
                <p className="font-semibold">{format(parseISO(subscription.start_date), 'MMMM d, yyyy')}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted">
                <Calendar className="h-4 w-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">End Date</p>
                <p className="font-semibold">{format(parseISO(subscription.end_date), 'MMMM d, yyyy')}</p>
              </div>
            </div>
          </div>

          {subscription.status === 'active' && (
            <>
              <Separator />
              <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                <Package className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Next Box Dispatch</p>
                  <p className="text-sm text-muted-foreground">
                    {format(parseISO(subscription.next_dispatch_date), 'MMMM d, yyyy')}
                  </p>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Actions */}
      {subscription.status === 'active' && (
        <Card>
          <CardHeader>
            <CardTitle>Actions</CardTitle>
            <CardDescription>Manage this subscription</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="text-destructive">
                  Cancel Subscription
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel Subscription?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Your subscription will remain active until {format(parseISO(subscription.end_date), 'MMMM d, yyyy')}, so you'll receive all the boxes you've paid for. After that, it won't renew.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep Subscription</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleCancel}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Cancel Subscription
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
