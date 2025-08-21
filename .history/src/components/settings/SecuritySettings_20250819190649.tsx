import React, { useState } from 'react';
import type { FormEvent } from 'react';
import type { User as UserType } from '@/entities/User';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Save, KeyRound } from "lucide-react";

// Define the user prop interface
interface SecuritySettingsProps {
  user: {
    pin?: string;
  };
}

// Mock update function since the original User was a type
const updateMyUserData = async (data: { pin: string }): Promise<void> => {
  // In a real app, this would be an API call
  console.log('Updating user data:', data);
  return new Promise((resolve) => setTimeout(resolve, 1000));
};

export default function SecuritySettings({ user }: SecuritySettingsProps) {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  const handlePinChange = async (e: FormEvent) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (newPin.length !== 4) {
      setMessage({ type: 'error', text: 'New PIN must be 4 digits.' });
      return;
    }

    if (newPin !== confirmPin) {
      setMessage({ type: 'error', text: 'New PINs do not match.' });
      return;
    }

    // In a real app, you might verify the current PIN/password
    // For now, we'll directly update it.
    if (user.pin && user.pin !== currentPin) {
        setMessage({ type: 'error', text: 'Current PIN is incorrect.' });
        return;
    }

    try {
      await updateMyUserData({ pin: newPin });
      setMessage({ type: 'success', text: 'PIN updated successfully!' });
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to update PIN. Please try again.' });
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <KeyRound className="w-5 h-5" />
          Password &amp; Security
        </h3>
        <p className="text-gray-600 mb-6">Manage your login credentials and security settings.</p>
      </div>
      
      <form onSubmit={handlePinChange} className="space-y-6">
        <div className="space-y-4 p-6 border rounded-lg">
          <h4 className="font-medium text-gray-900">Change PIN</h4>
          {user.pin && (
            <div className="space-y-2">
                <Label htmlFor="currentPin">Current PIN</Label>
                <Input
                id="currentPin"
                type="password"
                maxLength={4}
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))}
                />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="newPin">New PIN (4 digits)</Label>
            <Input
              id="newPin"
              type="password"
              maxLength={4}
              value={newPin}
              onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPin">Confirm New PIN</Label>
            <Input
              id="confirmPin"
              type="password"
              maxLength={4}
              value={confirmPin}
              onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
            />
          </div>
        </div>

        {message.text && (
          <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        <div className="flex justify-end">
          <Button type="submit" className="primary-gradient">
            <Save className="w-4 h-4 mr-2" />
            Update PIN
          </Button>
        </div>
      </form>
    </div>
  );
}