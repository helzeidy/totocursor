import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAddress } from '@/hooks/useAddress';
import { useAuth } from '@/hooks/useAuth';
import { EMIRATES } from '@/lib/constants';
import { Loader2, MapPin, Info } from 'lucide-react';

interface AddressStepProps {
  onComplete: () => void;
}

export function AddressStep({ onComplete }: AddressStepProps) {
  const { user } = useAuth();
  const { address, upsertAddress } = useAddress(user?.id);
  
  const [mobileNumber, setMobileNumber] = useState(address?.mobile_number || '');
  const [emirate, setEmirate] = useState(address?.emirate || '');
  const [area, setArea] = useState(address?.area || '');
  const [building, setBuilding] = useState(address?.building || '');
  const [apartmentNumber, setApartmentNumber] = useState(address?.apartment_number || '');

  const selectedEmirate = EMIRATES.find(e => e.value === emirate);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    await upsertAddress.mutateAsync({
      mobile_number: mobileNumber,
      emirate,
      area,
      building,
      apartment_number: apartmentNumber,
    });

    onComplete();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="mobileNumber">Mobile Number</Label>
        <Input
          id="mobileNumber"
          type="tel"
          placeholder="+971 50 123 4567"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          required
        />
        <p className="text-xs text-muted-foreground">
          For delivery coordination
        </p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="emirate">Emirate</Label>
        <Select value={emirate} onValueChange={setEmirate} required>
          <SelectTrigger>
            <SelectValue placeholder="Select emirate" />
          </SelectTrigger>
          <SelectContent>
            {EMIRATES.map((e) => (
              <SelectItem key={e.value} value={e.value}>
                {e.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selectedEmirate && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 text-sm">
            <Info className="h-4 w-4 text-primary mt-0.5 shrink-0" />
            <span className="text-muted-foreground">{selectedEmirate.deliveryNote}</span>
          </div>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="area">Area</Label>
        <Input
          id="area"
          type="text"
          placeholder="e.g., Downtown, JBR, Business Bay"
          value={area}
          onChange={(e) => setArea(e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="building">Building Name/Number</Label>
          <Input
            id="building"
            type="text"
            placeholder="e.g., Marina Tower"
            value={building}
            onChange={(e) => setBuilding(e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="apartmentNumber">Apartment/Villa</Label>
          <Input
            id="apartmentNumber"
            type="text"
            placeholder="e.g., 1205"
            value={apartmentNumber}
            onChange={(e) => setApartmentNumber(e.target.value)}
            required
          />
        </div>
      </div>

      <Button
        type="submit"
        className="w-full"
        disabled={upsertAddress.isPending || !emirate}
      >
        {upsertAddress.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Saving...
          </>
        ) : (
          <>
            <MapPin className="mr-2 h-4 w-4" />
            Save Address & Continue
          </>
        )}
      </Button>
    </form>
  );
}
