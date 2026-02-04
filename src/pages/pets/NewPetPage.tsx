import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { PetStep } from '@/components/onboarding/PetStep';
import { ArrowLeft } from 'lucide-react';

export default function NewPetPage() {
  const navigate = useNavigate();

  const handleComplete = (petId: string) => {
    navigate(`/pets/${petId}`);
  };

  return (
    <div className="space-y-6">
      <Button
        variant="ghost"
        onClick={() => navigate('/pets')}
        className="-ml-2"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Pets
      </Button>

      <Card>
        <CardHeader>
          <CardTitle>Add a New Pet</CardTitle>
          <CardDescription>Tell us about your furry friend</CardDescription>
        </CardHeader>
        <CardContent>
          <PetStep onComplete={handleComplete} />
        </CardContent>
      </Card>
    </div>
  );
}
