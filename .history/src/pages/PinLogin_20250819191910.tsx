import React, { useState, useEffect } from 'react';
import type { User } from '@/entities/User';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Lock } from 'lucide-react';

// Define the props interface
interface PinLoginPageProps {
  onPinVerified: () => void;
  user?: {
    pin: string;
    full_name: string;
    // Add other user properties you need
  } | null;
}

// Define props interfaces for child components
interface PinInputDisplayProps {
  length?: number;
  pinLength: number;
}

interface NumpadProps {
  onKeyPress: (key: string) => void;
}

const PinInputDisplay = ({ length = 4, pinLength }: PinInputDisplayProps) => (
  <div className="flex justify-center items-center gap-3">
    {Array.from({ length }).map((_, i) => (
      <div
        key={i}
        className={`w-4 h-4 rounded-full transition-all duration-200 ${
          i < pinLength ? 'bg-primary' : 'bg-gray-300'
        }`}
      />
    ))}
  </div>
);

const Numpad = ({ onKeyPress }: NumpadProps) => {
  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '⌫'];
  return (
    <div className="grid grid-cols-3 gap-4">
      {keys.map((key) => (
        <Button
          key={key}
          variant="outline"
          className="h-20 text-2xl font-bold bg-white/50 hover:bg-white/80"
          onClick={() => onKeyPress(key)}
        >
          {key}
        </Button>
      ))}
    </div>
  );
};

export default function PinLoginPage({ onPinVerified, user }: PinLoginPageProps) {
  const userName = user?.full_name?.split(' ')[0] || 'User';
  const userPin = user?.pin || '';

  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const PIN_LENGTH = 4;

  const handleKeyPress = (key: string) => {
    setError('');
    if (key === '⌫') {
      setPin((p) => p.slice(0, -1));
    } else if (key === 'C') {
      setPin('');
    } else if (pin.length < PIN_LENGTH) {
      setPin((p) => p + key);
    }
  };

  useEffect(() => {
    if (pin.length === PIN_LENGTH) {
      verifyPin();
    }
  }, [pin]);

  const verifyPin = () => {
    if (user && user.pin === pin) {
      sessionStorage.setItem('pin_verified', 'true');
      onPinVerified();
    } else {
      setError('Invalid PIN. Please try again.');
      setTimeout(() => setPin(''), 500);
    }
  };

  const handleLogout = async () => {
    // You'll need to implement or import a proper logout function
    // For now, this is commented out since userPin is a string, not an object
    // await userPin.logout();
    console.log('Logout functionality to be implemented');
    window.location.reload();
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 dark:from-gray-800 dark:to-gray-900 p-4">
      <div className="w-full max-w-sm mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="w-16 h-16 primary-gradient rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold">Enter PIN</h1>
          <p className="text-gray-500">
            Welcome back, {userName}!
          </p>
          <PinInputDisplay length={PIN_LENGTH} pinLength={pin.length} />
        </div>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Numpad onKeyPress={handleKeyPress} />
        
        <Button variant="link" onClick={handleLogout} className="text-gray-500">
          Not you? Log out
        </Button>
      </div>
    </div>
  );
}