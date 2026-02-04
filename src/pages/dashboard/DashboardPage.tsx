import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { usePets } from '@/hooks/usePets';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { useAddress } from '@/hooks/useAddress';
import { MAX_PETS_PER_USER } from '@/lib/constants';
import { PawPrint, CreditCard, Truck, Plus, Calendar, MapPin, Package, ChevronRight, Loader2 } from 'lucide-react';
import { format, parseISO } from 'date-fns';
import splashIcon from '@/assets/splash-icon.png';

export default function DashboardPage() {
  const { user } = useAuth();
  const { profile, isLoading: profileLoading } = useProfile(user?.id);
  const { pets, isLoading: petsLoading, canAddPet } = usePets(user?.id);
  const { activeSubscriptions, isLoading: subsLoading } = useSubscriptions(user?.id);
  const { address, isLoading: addressLoading } = useAddress(user?.id);

  const isLoading = profileLoading || petsLoading || subsLoading || addressLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Get next dispatch date from active subscriptions
  const upcomingDispatch = activeSubscriptions
    .map(s => s.next_dispatch_date)
    .sort()[0];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <Card className="overflow-hidden bg-gradient-to-r from-primary/10 to-accent/10">
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <img src={splashIcon} alt="" className="w-16 h-16 hidden sm:block" />
            <div>
              <h1 className="text-2xl font-bold">
                Welcome back, {profile?.display_name || 'Pet Parent'}! 👋
              </h1>
              <p className="text-muted-foreground">
                Here's what's happening with your furry friends.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Pets Card */}
        <Link to="/pets">
          <Card className="card-hover h-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-primary/10">
                  <PawPrint className="h-5 w-5 text-primary" />
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="text-3xl font-bold">{pets.length}</div>
              <p className="text-sm text-muted-foreground">
                {pets.length === 1 ? 'Pet' : 'Pets'} registered
              </p>
              {canAddPet && (
                <Badge variant="secondary" className="mt-2">
                  Add up to {MAX_PETS_PER_USER - pets.length} more
                </Badge>
              )}
            </CardContent>
          </Card>
        </Link>

        {/* Subscriptions Card */}
        <Link to="/subscriptions">
          <Card className="card-hover h-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-accent/10">
                  <CreditCard className="h-5 w-5 text-accent" />
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="text-3xl font-bold">{activeSubscriptions.length}</div>
              <p className="text-sm text-muted-foreground">
                Active subscription{activeSubscriptions.length !== 1 ? 's' : ''}
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Next Delivery Card */}
        <Card className="h-full">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-success/10">
                <Package className="h-5 w-5 text-success" />
              </div>
            </div>
            {upcomingDispatch ? (
              <>
                <div className="text-xl font-bold">
                  {format(parseISO(upcomingDispatch), 'MMM d')}
                </div>
                <p className="text-sm text-muted-foreground">Next dispatch</p>
              </>
            ) : (
              <>
                <div className="text-xl font-bold text-muted-foreground">—</div>
                <p className="text-sm text-muted-foreground">No upcoming delivery</p>
              </>
            )}
          </CardContent>
        </Card>

        {/* Address Card */}
        <Link to="/delivery">
          <Card className="card-hover h-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-info/10">
                  <MapPin className="h-5 w-5 text-info" />
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
              {address ? (
                <>
                  <div className="text-sm font-medium truncate capitalize">{address.emirate.replace('-', ' ')}</div>
                  <p className="text-sm text-muted-foreground truncate">
                    {address.area}, {address.building}
                  </p>
                </>
              ) : (
                <>
                  <div className="text-sm font-medium text-muted-foreground">No address</div>
                  <p className="text-sm text-muted-foreground">Add delivery address</p>
                </>
              )}
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>What would you like to do?</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <Link to={canAddPet ? '/pets/new' : '#'}>
            <Button
              variant="outline"
              className="w-full h-auto py-4 flex-col gap-2"
              disabled={!canAddPet}
            >
              <Plus className="h-5 w-5" />
              <span>Add a Pet</span>
              {!canAddPet && (
                <span className="text-xs text-muted-foreground">Max {MAX_PETS_PER_USER} pets</span>
              )}
            </Button>
          </Link>
          
          <Link to="/delivery">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
              <Truck className="h-5 w-5" />
              <span>Manage Delivery</span>
            </Button>
          </Link>
          
          <Link to="/subscriptions">
            <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
              <Calendar className="h-5 w-5" />
              <span>View Schedule</span>
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* My Pets */}
      {pets.length > 0 && (
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>My Pets</CardTitle>
              <CardDescription>Your registered furry friends</CardDescription>
            </div>
            {canAddPet && (
              <Link to="/pets/new">
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Pet
                </Button>
              </Link>
            )}
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {pets.map((pet) => {
                const subscription = activeSubscriptions.find(s => s.pet_id === pet.id);
                return (
                  <Link key={pet.id} to={`/pets/${pet.id}`}>
                    <div className="flex items-center gap-4 p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                      <div className="text-3xl">
                        {pet.pet_type === 'cat' ? '🐱' : '🐕'}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{pet.name}</h3>
                        <p className="text-sm text-muted-foreground capitalize">
                          {pet.age_group} {pet.pet_type}
                        </p>
                      </div>
                      {subscription ? (
                        <Badge variant="secondary" className="bg-success/10 text-success">
                          Active
                        </Badge>
                      ) : (
                        <Badge variant="outline">No subscription</Badge>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {pets.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-6xl mb-4">🐾</div>
            <h3 className="text-xl font-semibold mb-2">No pets yet!</h3>
            <p className="text-muted-foreground mb-6">
              Add your first pet to get started with surprise boxes.
            </p>
            <Link to="/pets/new">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Your First Pet
              </Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
