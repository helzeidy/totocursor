import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/hooks/useAuth';
import { useAddress } from '@/hooks/useAddress';
import { EMIRATES } from '@/lib/constants';
import { Loader2, MapPin, Info, Truck } from 'lucide-react';

export default function DeliveryPage() {
  const { user } = useAuth();
  const { address, isLoading, upsertAddress } = useAddress(user?.id);

  const [mobileNumber, setMobileNumber] = useState('');
  const [emirate, setEmirate] = useState('');
  const [area, setArea] = useState('');
  const [building, setBuilding] = useState('');
  const [apartmentNumber, setApartmentNumber] = useState('');
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (address) {
      setMobileNumber(address.mobile_number || '');
      setEmirate(address.emirate || '');
      setArea(address.area || '');
      setBuilding(address.building || '');
      setApartmentNumber(address.apartment_number || '');
    }
  }, [address]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const selectedEmirate = EMIRATES.find(e => e.value === emirate);

  const handleSave = async () => {
    await upsertAddress.mutateAsync({
      mobile_number: mobileNumber,
      emirate,
      area,
      building,
      apartment_number: apartmentNumber,
    });
    setHasChanges(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Delivery Address</h1>
        <p className="text-muted-foreground">
          Where should we send your pet boxes?
        </p>
      </div>

      {/* Delivery Info */}
      <Card className="bg-muted/50">
        <CardContent className="p-6 flex items-start gap-4">
          <Truck className="h-6 w-6 text-primary shrink-0" />
          <div>
            <h3 className="font-medium mb-1">Delivery Information</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Boxes ship on the 1st of each month</li>
              <li>• Dubai: Same-day to next-day delivery</li>
              <li>• Other Emirates: 1-3 business days</li>
              <li>• Changes made after cutoff apply to the next cycle</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* Address Form */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Delivery Details
          </CardTitle>
          <CardDescription>
            {address ? 'Update your delivery address' : 'Add your delivery address'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="mobileNumber">Mobile Number</Label>
            <Input
              id="mobileNumber"
              type="tel"
              placeholder="+971 50 123 4567"
              value={mobileNumber}
              onChange={(e) => {
                setMobileNumber(e.target.value);
                setHasChanges(true);
              }}
            />
            <p className="text-xs text-muted-foreground">
              For delivery coordination
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="emirate">Emirate</Label>
            <Select 
              value={emirate} 
              onValueChange={(v) => {
                setEmirate(v);
                setHasChanges(true);
              }}
            >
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
              onChange={(e) => {
                setArea(e.target.value);
                setHasChanges(true);
              }}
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
                onChange={(e) => {
                  setBuilding(e.target.value);
                  setHasChanges(true);
                }}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="apartmentNumber">Apartment/Villa</Label>
              <Input
                id="apartmentNumber"
                type="text"
                placeholder="e.g., 1205"
                value={apartmentNumber}
                onChange={(e) => {
                  setApartmentNumber(e.target.value);
                  setHasChanges(true);
                }}
              />
            </div>
          </div>

          <Button
            onClick={handleSave}
            disabled={!hasChanges || upsertAddress.isPending || !emirate || !mobileNumber || !area || !building || !apartmentNumber}
            className="w-full"
          >
            {upsertAddress.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Address'
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
