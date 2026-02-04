import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { useAuth } from '@/hooks/useAuth';
import { useProfile } from '@/hooks/useProfile';
import { AddressStep } from '@/components/onboarding/AddressStep';
import { PetStep } from '@/components/onboarding/PetStep';
import { SubscriptionStep } from '@/components/onboarding/SubscriptionStep';
import { Loader2, ArrowLeft } from 'lucide-react';
import logoHorizontal from '@/assets/logo-horizontal.png';

const STEPS = [
  { id: 'address', title: 'Delivery Address', description: 'Where should we send your boxes?' },
  { id: 'pet', title: 'Your First Pet', description: 'Tell us about your furry friend' },
  { id: 'subscription', title: 'Choose Plan', description: 'Pick a subscription for your pet' },
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [petId, setPetId] = useState<string | null>(null);
  const { user, signOut } = useAuth();
  const { completeOnboarding } = useProfile(user?.id);
  const navigate = useNavigate();

  const progress = ((currentStep + 1) / STEPS.length) * 100;

  const handleAddressComplete = () => {
    setCurrentStep(1);
  };

  const handlePetComplete = (newPetId: string) => {
    setPetId(newPetId);
    setCurrentStep(2);
  };

  const handleSubscriptionComplete = async () => {
    await completeOnboarding.mutateAsync();
    navigate('/dashboard');
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <img src={logoHorizontal} alt="Toto's Bureau" className="h-10" />
          <Button variant="ghost" size="sm" onClick={signOut}>
            Sign Out
          </Button>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {currentStep + 1} of {STEPS.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Step Indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {STEPS.map((step, index) => (
            <div
              key={step.id}
              className={`w-3 h-3 rounded-full transition-colors ${
                index <= currentStep ? 'bg-primary' : 'bg-muted'
              }`}
            />
          ))}
        </div>

        {/* Current Step */}
        <Card>
          <CardHeader>
            {currentStep > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="w-fit -ml-2 mb-2"
                onClick={handleBack}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            )}
            <CardTitle className="text-2xl">{STEPS[currentStep].title}</CardTitle>
            <CardDescription>{STEPS[currentStep].description}</CardDescription>
          </CardHeader>
          <CardContent>
            {currentStep === 0 && (
              <AddressStep onComplete={handleAddressComplete} />
            )}
            {currentStep === 1 && (
              <PetStep onComplete={handlePetComplete} />
            )}
            {currentStep === 2 && petId && (
              <SubscriptionStep petId={petId} onComplete={handleSubscriptionComplete} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
