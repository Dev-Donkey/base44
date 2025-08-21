import React, { useState, useEffect } from 'react';
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { X, Save } from "lucide-react";

export default function UserForm({ user, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    role: 'user',
    phone: '',
    pin: '',
    branch_id: '',
    is_active: true
  });

  useEffect(() => {
    if (user) {
      setFormData(user);
    }
  }, [user]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="flex-1 overflow-auto">
        <CardHeader className="flex flex-row items-center justify-between border-b sticky top-0 bg-white z-10">
          <CardTitle className="text-xl font-bold">
            {user ? 'Edit User' : 'Invite User'}
          </CardTitle>
          <Button variant="ghost" size="icon" type="button" onClick={onCancel}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="p-6 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Full Name</Label>
            <Input id="full_name" value={formData.full_name} onChange={(e) => handleInputChange('full_name', e.target.value)} required />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" value={formData.email} onChange={(e) => handleInputChange('email', e.target.value)} required />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={formData.role} onValueChange={(value) => handleInputChange('role', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">SuperUser</SelectItem>
                <SelectItem value="user">Waiter/Product Manager</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" value={formData.phone} onChange={(e) => handleInputChange('phone', e.target.value)} />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="pin">PIN (4 digits)</Label>
            <Input id="pin" type="password" maxLength="4" value={formData.pin} onChange={(e) => handleInputChange('pin', e.target.value)} />
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="is_active">User Active</Label>
            <Switch id="is_active" checked={formData.is_active} onCheckedChange={(checked) => handleInputChange('is_active', checked)} />
          </div>
        </CardContent>

        <div className="p-6 border-t bg-gray-50 flex justify-end gap-3 sticky bottom-0">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="primary-gradient">
            <Save className="w-4 h-4 mr-2" />
            {user ? 'Update User' : 'Send Invitation'}
          </Button>
        </div>
      </form>
    </div>
  );
}