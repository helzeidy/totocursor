import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useAuth } from '@/hooks/useAuth';
import { usePets } from '@/hooks/usePets';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { MAX_PETS_PER_USER } from '@/lib/constants';
import { Plus, ChevronRight, Loader2, Info } from 'lucide-react';

export default function PetsListPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { pets, isLoading, canAddPet } = usePets(user?.id);
  const { activeSubscriptions } = useSubscriptions(user?.id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">My Pets</h1>
          <p className="text-muted-foreground">
            {pets.length} of {MAX_PETS_PER_USER} pets
          </p>
        </div>
        
        {canAddPet ? (
          <Link to="/pets/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Pet
            </Button>
          </Link>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button disabled>
                <Plus className="h-4 w-4 mr-2" />
                Add Pet
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Maximum of {MAX_PETS_PER_USER} pets allowed</p>
            </TooltipContent>
          </Tooltip>
        )}
      </div>

      {pets.length === 0 ? (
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
      ) : (
        <div className="grid gap-4">
          {pets.map((pet) => {
            const subscription = activeSubscriptions.find(s => s.pet_id === pet.id);
            const hasAllergies = pet.allergies.length > 0 || pet.things_to_avoid.length > 0;

            return (
              <Card
                key={pet.id}
                className="cursor-pointer card-hover"
                onClick={() => navigate(`/pets/${pet.id}`)}
              >
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="text-4xl shrink-0">
                      {pet.pet_type === 'cat' ? '🐱' : '🐕'}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-semibold">{pet.name}</h3>
                        {hasAllergies && (
                          <Tooltip>
                            <TooltipTrigger>
                              <Info className="h-4 w-4 text-warning" />
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>Has allergies/avoid items</p>
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground capitalize">
                        {pet.age_group} {pet.pet_type}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mt-2">
                        {subscription ? (
                          <Badge variant="secondary" className="bg-success/10 text-success">
                            {subscription.tier_duration_months}mo subscription
                          </Badge>
                        ) : (
                          <Badge variant="outline">No subscription</Badge>
                        )}
                        
                        {pet.preference_swap_note && (
                          <Badge variant="outline">{pet.preference_swap_note}</Badge>
                        )}
                      </div>
                    </div>
                    
                    <ChevronRight className="h-5 w-5 text-muted-foreground shrink-0" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
