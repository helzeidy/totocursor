import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { usePets } from '@/hooks/usePets';
import { useAuth } from '@/hooks/useAuth';
import { PET_TYPES, AGE_GROUPS, COMMON_ALLERGIES, COMMON_AVOID_ITEMS } from '@/lib/constants';
import { Loader2, PawPrint, X, Plus, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PetStepProps {
  onComplete: (petId: string) => void;
}

export function PetStep({ onComplete }: PetStepProps) {
  const { user } = useAuth();
  const { createPet } = usePets(user?.id);
  
  const [name, setName] = useState('');
  const [petType, setPetType] = useState<'cat' | 'dog' | ''>('');
  const [ageGroup, setAgeGroup] = useState<'kitten' | 'puppy' | 'adult' | 'senior' | ''>('');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [allergyInput, setAllergyInput] = useState('');
  const [thingsToAvoid, setThingsToAvoid] = useState<string[]>([]);
  const [avoidInput, setAvoidInput] = useState('');
  const [preferenceSwapNote, setPreferenceSwapNote] = useState('');

  const validAgeGroups = AGE_GROUPS.filter(
    ag => ag.petType === 'both' || ag.petType === petType
  );

  // Reset age group if it becomes invalid when pet type changes
  React.useEffect(() => {
    if (petType && ageGroup) {
      const isValid = validAgeGroups.some(ag => ag.value === ageGroup);
      if (!isValid) {
        setAgeGroup('');
      }
    }
  }, [petType]);

  const addAllergy = (value: string) => {
    const trimmed = value.trim();
    if (trimmed && !allergies.includes(trimmed)) {
      setAllergies([...allergies, trimmed]);
    }
    setAllergyInput('');
  };

  const removeAllergy = (value: string) => {
    setAllergies(allergies.filter(a => a !== value));
  };

  const addAvoid = (value: string) => {
    const trimmed = value.trim();
    if (trimmed && !thingsToAvoid.includes(trimmed)) {
      setThingsToAvoid([...thingsToAvoid, trimmed]);
    }
    setAvoidInput('');
  };

  const removeAvoid = (value: string) => {
    setThingsToAvoid(thingsToAvoid.filter(a => a !== value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!petType || !ageGroup) return;

    const result = await createPet.mutateAsync({
      name,
      pet_type: petType,
      age_group: ageGroup,
      allergies,
      things_to_avoid: thingsToAvoid,
      preference_swap_note: preferenceSwapNote || undefined,
    });

    if (result?.id) {
      onComplete(result.id);
    }
  };

  const isValid = name && petType && ageGroup;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Pet Name */}
      <div className="space-y-2">
        <Label htmlFor="name">Pet Name</Label>
        <Input
          id="name"
          type="text"
          placeholder="What's your pet's name?"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Pet Type */}
      <div className="space-y-3">
        <Label>Pet Type *</Label>
        <div className="grid grid-cols-2 gap-4">
          {PET_TYPES.map((type) => (
            <button
              key={type.value}
              type="button"
              onClick={() => setPetType(type.value)}
              className={cn(
                'flex flex-col items-center gap-2 p-6 rounded-lg border-2 transition-all',
                petType === type.value
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-muted-foreground/50'
              )}
            >
              <span className="text-4xl">{type.emoji}</span>
              <span className="font-medium">{type.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Age Group */}
      {petType && (
        <div className="space-y-3">
          <Label>Age Group *</Label>
          <RadioGroup
            value={ageGroup}
            onValueChange={(v) => setAgeGroup(v as typeof ageGroup)}
            className="grid grid-cols-2 gap-3"
          >
            {validAgeGroups.map((ag) => (
              <label
                key={ag.value}
                className={cn(
                  'flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-all',
                  ageGroup === ag.value
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-muted-foreground/50'
                )}
              >
                <RadioGroupItem value={ag.value} />
                <span className="font-medium">{ag.label}</span>
              </label>
            ))}
          </RadioGroup>
        </div>
      )}

      {/* Allergies */}
      <div className="space-y-3">
        <Label>Allergies (optional)</Label>
        <div className="flex flex-wrap gap-2 mb-2">
          {allergies.map((allergy) => (
            <Badge key={allergy} variant="secondary" className="gap-1">
              {allergy}
              <button type="button" onClick={() => removeAllergy(allergy)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Add allergy..."
            value={allergyInput}
            onChange={(e) => setAllergyInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addAllergy(allergyInput);
              }
            }}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => addAllergy(allergyInput)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-1">
          {COMMON_ALLERGIES.filter(a => !allergies.includes(a)).slice(0, 5).map((suggestion) => (
            <Badge
              key={suggestion}
              variant="outline"
              className="cursor-pointer hover:bg-muted"
              onClick={() => addAllergy(suggestion)}
            >
              + {suggestion}
            </Badge>
          ))}
        </div>
      </div>

      {/* Things to Avoid */}
      <div className="space-y-3">
        <Label>Things to Avoid (optional)</Label>
        <div className="flex flex-wrap gap-2 mb-2">
          {thingsToAvoid.map((item) => (
            <Badge key={item} variant="secondary" className="gap-1">
              {item}
              <button type="button" onClick={() => removeAvoid(item)}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Add item to avoid..."
            value={avoidInput}
            onChange={(e) => setAvoidInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addAvoid(avoidInput);
              }
            }}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => addAvoid(avoidInput)}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-1">
          {COMMON_AVOID_ITEMS.filter(a => !thingsToAvoid.includes(a)).slice(0, 5).map((suggestion) => (
            <Badge
              key={suggestion}
              variant="outline"
              className="cursor-pointer hover:bg-muted"
              onClick={() => addAvoid(suggestion)}
            >
              + {suggestion}
            </Badge>
          ))}
        </div>
      </div>

      {/* Swap Preference */}
      <div className="space-y-2">
        <Label htmlFor="swapNote">Swap Preference (optional)</Label>
        <Textarea
          id="swapNote"
          placeholder="e.g., 'no toys - extra treats please!'"
          value={preferenceSwapNote}
          onChange={(e) => setPreferenceSwapNote(e.target.value)}
          rows={2}
        />
        <p className="text-xs text-muted-foreground">
          One exclusion note that triggers a swap when possible
        </p>
      </div>

      {/* Safety Notice */}
      {(allergies.length > 0 || thingsToAvoid.length > 0) && (
        <div className="flex items-start gap-3 p-4 rounded-lg bg-warning/10 border border-warning/20">
          <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">Safety first!</strong> We'll do our best to exclude items that match your allergies and avoid list from your boxes.
          </p>
        </div>
      )}

      <Button
        type="submit"
        className="w-full"
        disabled={createPet.isPending || !isValid}
      >
        {createPet.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Adding {name || 'pet'}...
          </>
        ) : (
          <>
            <PawPrint className="mr-2 h-4 w-4" />
            Add {name || 'Pet'} & Continue
          </>
        )}
      </Button>
    </form>
  );
}
