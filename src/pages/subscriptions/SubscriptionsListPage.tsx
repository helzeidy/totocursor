import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { usePets } from '@/hooks/usePets';
import { ChevronRight, Loader2, Calendar, Plus, Package } from 'lucide-react';
import { format, parseISO } from 'date-fns';

export default function SubscriptionsListPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { subscriptions, isLoading } = useSubscriptions(user?.id);
  const { pets } = usePets(user?.id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Pets without active subscription
  const petsWithoutSub = pets.filter(
    pet => !subscriptions.some(s => s.pet_id === pet.id && s.status === 'active')
  );

  // Group subscriptions by next dispatch date
  const upcomingDispatches = [...new Set(
    subscriptions
      .filter(s => s.status === 'active')
      .map(s => s.next_dispatch_date)
  )].sort();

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Subscriptions</h1>
          <p className="text-muted-foreground">
            Manage your pet subscriptions
          </p>
        </div>
      </div>

      {/* Delivery Schedule */}
      {upcomingDispatches.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Delivery Schedule</CardTitle>
            </div>
            <CardDescription>Upcoming box dispatches</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingDispatches.map(date => {
                const subsForDate = subscriptions.filter(
                  s => s.next_dispatch_date === date && s.status === 'active'
                );
                return (
                  <div key={date} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
                    <div className="p-3 rounded-lg bg-primary/10">
                      <Package className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">
                        {format(parseISO(date), 'MMMM d, yyyy')}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {subsForDate.length} box{subsForDate.length !== 1 ? 'es' : ''}: {subsForDate.map(s => s.pet?.name).join(', ')}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pets needing subscription */}
      {petsWithoutSub.length > 0 && (
        <Card className="border-dashed">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-3xl">
                  {petsWithoutSub.map(p => p.pet_type === 'cat' ? '🐱' : '🐕').join('')}
                </div>
                <div>
                  <p className="font-medium">
                    {petsWithoutSub.map(p => p.name).join(', ')} need{petsWithoutSub.length === 1 ? 's' : ''} a subscription
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Subscribe to receive monthly surprise boxes!
                  </p>
                </div>
              </div>
              <Link to={`/subscriptions/new?pet=${petsWithoutSub[0].id}`}>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Subscribe
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Subscriptions List */}
      {subscriptions.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold mb-2">No subscriptions yet!</h3>
            <p className="text-muted-foreground mb-6">
              {pets.length > 0
                ? 'Subscribe to receive monthly surprise boxes for your pets.'
                : 'Add a pet first, then subscribe to receive monthly boxes.'}
            </p>
            {pets.length > 0 ? (
              <Link to={`/subscriptions/new?pet=${pets[0].id}`}>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Subscription
                </Button>
              </Link>
            ) : (
              <Link to="/pets/new">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Pet
                </Button>
              </Link>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold">All Subscriptions</h2>
          {subscriptions.map((sub) => (
            <Card
              key={sub.id}
              className="cursor-pointer card-hover"
              onClick={() => navigate(`/subscriptions/${sub.id}`)}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="text-4xl shrink-0">
                    {sub.pet?.pet_type === 'cat' ? '🐱' : '🐕'}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{sub.pet?.name}</h3>
                      {getStatusBadge(sub.status)}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {sub.tier_duration_months} month plan • {sub.price_paid_aed} AED
                    </p>
                    
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                      <span>
                        Ends: {format(parseISO(sub.end_date), 'MMM d, yyyy')}
                      </span>
                      {sub.status === 'active' && (
                        <span>
                          Next box: {format(parseISO(sub.next_dispatch_date), 'MMM d')}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
