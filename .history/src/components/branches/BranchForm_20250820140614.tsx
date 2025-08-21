import React, { useState, useEffect } from 'react';
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { X, Save } from "lucide-react";

const CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY', 'CHF', 'CNY'] as const;
type Currency = typeof CURRENCIES[number];

interface Branch {
  id?: string;
  name: string;
  address: string;
  phone: string;
  currency: Currency;
  tax_rate: number;
  is_active: boolean;
}

interface BranchFormProps {
  branch?: Branch;
  onSave: (branchData: Branch) => void;
  onCancel: () => void;
}

export default function BranchForm({ branch, onSave, onCancel }: BranchFormProps) {
  const [formData, setFormData] = useState<Branch>({
    name: '',
    address: '',
    phone: '',
    currency: 'USD',
    tax_rate: 10,
    is_active: true
  });

  useEffect(() => {
    if (branch) {
      setFormData(branch);
    }
  }, [branch]);

  const handleInputChange = (field: keyof Branch, value: string | number | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="flex-1 overflow-auto">
        <CardHeader className="flex flex-row items-center justify-between border-b sticky top-0 bg-white z-10">
          <CardTitle className="text-xl font-bold">
            {branch ? 'Edit Branch' : 'New Branch'}
          </CardTitle>
          <Button variant="ghost" size="icon" type="button" onClick={onCancel}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Branch Name</Label>
            <Input 
              id="name" 
              value={formData.name} 
              onChange={(e) => handleInputChange('name', e.target.value)} 
              required 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input 
              id="address" 
              value={formData.address} 
              onChange={(e) => handleInputChange('address', e.target.value)} 
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input 
              id="phone" 
              value={formData.phone} 
              onChange={(e) => handleInputChange('phone', e.target.value)} 
            />
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <select 
                id="currency" 
                value={formData.currency} 
                onChange={(e) => handleInputChange('currency', e.target.value as Currency)}
                className="w-full h-10 px-3 border border-gray-300 rounded-md"
              >
                {CURRENCIES.map(curr => (
                  <option key={curr} value={curr}>{curr}</option>
                ))}
              </select>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="tax_rate">Tax Rate (%)</Label>
              <Input 
                id="tax_rate" 
                type="number" 
                step="0.01" 
                value={formData.tax_rate} 
                onChange={(e) => handleInputChange('tax_rate', parseFloat(e.target.value))} 
              />
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="is_active">Branch Active</Label>
            <Switch 
              id="is_active" 
              checked={formData.is_active} 
              onCheckedChange={(checked) => handleInputChange('is_active', checked)} 
            />
          </div>
        </CardContent>

        <div className="p-6 border-t bg-gray-50 flex justify-end gap-3 sticky bottom-0">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="primary-gradient">
            <Save className="w-4 h-4 mr-2" />
            Save Branch
          </Button>
        </div>
      </form>
    </div>
  );
}