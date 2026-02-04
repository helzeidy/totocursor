import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { usePets } from '@/hooks/usePets';
import { usePet } from '@/hooks/usePets';
import { SubscriptionStep } from '@/components/onboarding/SubscriptionStep';
import { ArrowLeft, Loader2 } from 'lucide-react';

export default function NewSubscriptionPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { pets, isLoading: petsLoading } = usePets(user?.id);
  
  const initialPetId = searchParams.get('pet');
  const [selectedPetId, setSelectedPetId] = React.useState<string>(initialPetId || '');

  if (petsLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Filter pets without active subscription
  const availablePets = pets; // Could filter out already subscribed pets

  const handleComplete = () => {
    navigate('/subscriptions');
  };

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

      <Card>
        <CardHeader>
          <CardTitle>New Subscription</CardTitle>
          <CardDescription>Choose a pet and subscription plan</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Pet Selection */}
          {!selectedPetId && (
            <div className="space-y-3">
              <Label>Select a Pet</Label>
              <Select value={selectedPetId} onValueChange={setSelectedPetId}>
                <SelectTrigger>
                  <SelectValue placeholder="Choose a pet" />
                </SelectTrigger>
                <SelectContent>
                  {availablePets.map((pet) => (
                    <SelectItem key={pet.id} value={pet.id}>
                      {pet.pet_type === 'cat' ? '🐱' : '🐕'} {pet.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Subscription Form */}
          {selectedPetId && (
            <SubscriptionStep petId={selectedPetId} onComplete={handleComplete} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
