import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { usePet } from '@/hooks/usePets';
import { usePricing } from '@/hooks/usePricing';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { usePayments } from '@/hooks/usePayments';
import { useAuth } from '@/hooks/useAuth';
import { SUBSCRIPTION_TIERS } from '@/lib/constants';
import { Loader2, CreditCard, Check, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SubscriptionStepProps {
  petId: string;
  onComplete: () => void;
}

export function SubscriptionStep({ petId, onComplete }: SubscriptionStepProps) {
  const { user } = useAuth();
  const { pet } = usePet(petId);
  const { getPriceForTier } = usePricing();
  const { createSubscription } = useSubscriptions(user?.id);
  const { processPayment } = usePayments(user?.id);
  
  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Mock card fields (for UI completeness)
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');

  if (!pet) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const petEmoji = pet.pet_type === 'cat' ? '🐱' : '🐕';
  const selectedPrice = selectedTier ? getPriceForTier(pet.pet_type, selectedTier) : null;

  const handleCheckout = async () => {
    if (!selectedTier || !selectedPrice) return;

    setIsProcessing(true);

    try {
      // Create subscription
      const subscription = await createSubscription.mutateAsync({
        pet_id: petId,
        tier_duration_months: selectedTier,
        price_paid_aed: selectedPrice,
      });

      // Process payment
      await processPayment.mutateAsync({
        subscription_id: subscription.id,
        amount_aed: selectedPrice,
      });

      onComplete();
    } catch (error) {
      // Error handling done in hooks
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Pet Summary */}
      <div className="flex items-center gap-4 p-4 rounded-lg bg-muted/50">
        <div className="text-4xl">{petEmoji}</div>
        <div>
          <h3 className="font-semibold">{pet.name}'s Subscription</h3>
          <p className="text-sm text-muted-foreground capitalize">
            {pet.age_group} {pet.pet_type}
          </p>
        </div>
      </div>

      {/* Tier Selection */}
      <div className="space-y-3">
        <Label>Choose Your Plan</Label>
        <div className="grid gap-3">
          {SUBSCRIPTION_TIERS.map((tier) => {
            const price = getPriceForTier(pet.pet_type, tier.months);
            const isSelected = selectedTier === tier.months;
            const monthlyPrice = price ? (price / tier.months).toFixed(0) : null;

            return (
              <button
                key={tier.months}
                type="button"
                onClick={() => setSelectedTier(tier.months)}
                className={cn(
                  'flex items-center justify-between p-4 rounded-lg border-2 text-left transition-all',
                  isSelected
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground/50'
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center',
                    isSelected ? 'border-primary bg-primary' : 'border-muted-foreground/30'
                  )}>
                    {isSelected && <Check className="h-3 w-3 text-primary-foreground" />}
                  </div>
                  <div>
                    <span className="font-semibold">{tier.label}</span>
                    {tier.savings > 0 && (
                      <Badge variant="secondary" className="ml-2 bg-success/10 text-success">
                        Save {tier.savings}%
                      </Badge>
                    )}
                    {monthlyPrice && (
                      <p className="text-sm text-muted-foreground">
                        ~{monthlyPrice} AED/month
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold">{price ?? '...'}</span>
                  <span className="text-muted-foreground"> AED</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedTier && (
        <>
          <Separator />

          {/* Payment Form (Mock) */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <Label>Payment Details</Label>
              <Badge variant="outline" className="ml-auto">Test Mode</Badge>
            </div>

            <div className="space-y-3">
              <Input
                placeholder="Card number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                />
                <Input
                  placeholder="CVC"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value)}
                />
              </div>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              🔒 This is a test payment. No real charges will be made.
            </p>
          </div>

          <Separator />

          {/* Order Summary */}
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subscription</span>
                <span>{SUBSCRIPTION_TIERS.find(t => t.months === selectedTier)?.label}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pet</span>
                <span>{petEmoji} {pet.name}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{selectedPrice} AED</span>
              </div>
            </CardContent>
          </Card>

          {/* Submit */}
          <Button
            onClick={handleCheckout}
            className="w-full"
            size="lg"
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Complete Subscription - {selectedPrice} AED
              </>
            )}
          </Button>
        </>
      )}
    </div>
  );
}
