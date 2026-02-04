import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { usePet, usePets } from '@/hooks/usePets';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { useSettings } from '@/hooks/useSettings';
import { useAuth } from '@/hooks/useAuth';
import { AGE_GROUPS, COMMON_ALLERGIES, COMMON_AVOID_ITEMS } from '@/lib/constants';
import { ArrowLeft, Loader2, Save, Trash2, X, Plus, AlertTriangle, Lock, CreditCard } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { pet, isLoading } = usePet(id);
  const { updatePet, deletePet } = usePets(user?.id);
  const { getSubscriptionForPet } = useSubscriptions(user?.id);
  const { isWithinCutoff } = useSettings();

  const [name, setName] = useState('');
  const [ageGroup, setAgeGroup] = useState<'kitten' | 'puppy' | 'adult' | 'senior'>('adult');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [allergyInput, setAllergyInput] = useState('');
  const [thingsToAvoid, setThingsToAvoid] = useState<string[]>([]);
  const [avoidInput, setAvoidInput] = useState('');
  const [preferenceSwapNote, setPreferenceSwapNote] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  const subscription = pet ? getSubscriptionForPet(pet.id) : null;
  const isLocked = subscription && isWithinCutoff(subscription.next_dispatch_date);

  useEffect(() => {
    if (pet) {
      setName(pet.name);
      setAgeGroup(pet.age_group);
      setAllergies(pet.allergies || []);
      setThingsToAvoid(pet.things_to_avoid || []);
      setPreferenceSwapNote(pet.preference_swap_note || '');
    }
  }, [pet]);

  if (isLoading || !pet) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const validAgeGroups = AGE_GROUPS.filter(
    ag => ag.petType === 'both' || ag.petType === pet.pet_type
  );

  const addAllergy = (value: string) => {
    const trimmed = value.trim();
    if (trimmed && !allergies.includes(trimmed)) {
      setAllergies([...allergies, trimmed]);
      setHasChanges(true);
    }
    setAllergyInput('');
  };

  const removeAllergy = (value: string) => {
    setAllergies(allergies.filter(a => a !== value));
    setHasChanges(true);
  };

  const addAvoid = (value: string) => {
    const trimmed = value.trim();
    if (trimmed && !thingsToAvoid.includes(trimmed)) {
      setThingsToAvoid([...thingsToAvoid, trimmed]);
      setHasChanges(true);
    }
    setAvoidInput('');
  };

  const removeAvoid = (value: string) => {
    setThingsToAvoid(thingsToAvoid.filter(a => a !== value));
    setHasChanges(true);
  };

  const handleSave = async () => {
    await updatePet.mutateAsync({
      id: pet.id,
      name,
      age_group: ageGroup,
      allergies,
      things_to_avoid: thingsToAvoid,
      preference_swap_note: preferenceSwapNote || undefined,
    });
    setHasChanges(false);
  };

  const handleDelete = async () => {
    await deletePet.mutateAsync(pet.id);
    navigate('/pets');
  };

  const petEmoji = pet.pet_type === 'cat' ? '🐱' : '🐕';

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

      {/* Cutoff Warning */}
      {isLocked && (
        <Card className="border-warning bg-warning/5">
          <CardContent className="p-4 flex items-start gap-3">
            <Lock className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            <div>
              <p className="font-medium">Changes locked for this cycle</p>
              <p className="text-sm text-muted-foreground">
                Your next box is being prepared. Any changes will apply to the following cycle.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pet Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="text-5xl">{petEmoji}</div>
            <div className="flex-1">
              <h1 className="text-2xl font-bold">{pet.name}</h1>
              <p className="text-muted-foreground capitalize">
                {pet.age_group} {pet.pet_type}
              </p>
            </div>
            {subscription ? (
              <Badge variant="secondary" className="bg-success/10 text-success">
                Active Subscription
              </Badge>
            ) : (
              <Link to={`/subscriptions/new?pet=${pet.id}`}>
                <Button>
                  <CreditCard className="h-4 w-4 mr-2" />
                  Subscribe
                </Button>
              </Link>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      <Card>
        <CardHeader>
          <CardTitle>Edit Profile</CardTitle>
          <CardDescription>Update {pet.name}'s information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setHasChanges(true);
              }}
            />
          </div>

          {/* Age Group */}
          <div className="space-y-3">
            <Label>Age Group</Label>
            <RadioGroup
              value={ageGroup}
              onValueChange={(v) => {
                setAgeGroup(v as typeof ageGroup);
                setHasChanges(true);
              }}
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

          <Separator />

          {/* Allergies */}
          <div className="space-y-3">
            <Label>Allergies</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {allergies.map((allergy) => (
                <Badge key={allergy} variant="secondary" className="gap-1">
                  {allergy}
                  <button type="button" onClick={() => removeAllergy(allergy)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {allergies.length === 0 && (
                <span className="text-sm text-muted-foreground">None specified</span>
              )}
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
          </div>

          {/* Things to Avoid */}
          <div className="space-y-3">
            <Label>Things to Avoid</Label>
            <div className="flex flex-wrap gap-2 mb-2">
              {thingsToAvoid.map((item) => (
                <Badge key={item} variant="secondary" className="gap-1">
                  {item}
                  <button type="button" onClick={() => removeAvoid(item)}>
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
              {thingsToAvoid.length === 0 && (
                <span className="text-sm text-muted-foreground">None specified</span>
              )}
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
          </div>

          {/* Swap Preference */}
          <div className="space-y-2">
            <Label htmlFor="swapNote">Swap Preference</Label>
            <Textarea
              id="swapNote"
              placeholder="e.g., 'no toys - extra treats please!'"
              value={preferenceSwapNote}
              onChange={(e) => {
                setPreferenceSwapNote(e.target.value);
                setHasChanges(true);
              }}
              rows={2}
            />
          </div>

          {/* Safety Notice */}
          {(allergies.length > 0 || thingsToAvoid.length > 0) && (
            <div className="flex items-start gap-3 p-4 rounded-lg bg-warning/10 border border-warning/20">
              <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                We'll do our best to exclude items that match your allergies and avoid list from your boxes.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button
              onClick={handleSave}
              disabled={!hasChanges || updatePet.isPending}
              className="flex-1"
            >
              {updatePet.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </>
              )}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Remove {pet.name}?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently remove {pet.name} and cancel any active subscriptions. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Remove Pet
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
