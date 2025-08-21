
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Save, Palette, Sun, Moon } from "lucide-react";

export default function AppearanceSettings() {
  const [appearance, setAppearance] = useState({
    darkMode: document.documentElement.classList.contains('dark'),
    compactMode: false,
    showAnimations: true,
    primaryColor: '#49A00B'
  });

  useEffect(() => {
    if (appearance.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // In a real app, you'd save this to localStorage or a backend
  }, [appearance.darkMode]);

  const handleSave = () => {
    console.log('Saving appearance settings:', appearance);
    // In a real app, you'd send this to a backend or save to local storage
  };

  const handleThemeChange = (checked) => {
    setAppearance(prev => ({ ...prev, darkMode: checked }));
  }

  const colorOptions = [
    { name: 'Forest Green (Default)', value: '#49A00B' },
    { name: 'Ocean Blue', value: '#3B82F6' },
    { name: 'Purple', value: '#8B5CF6' },
    { name: 'Orange', value: '#F97316' },
    { name: 'Red', value: '#EF4444' }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Palette className="w-5 h-5" />
          Appearance Settings
        </h3>
        <p className="text-gray-600 mb-6">Customize the look and feel of your application</p>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium mb-2">Theme</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg border">
            <div className="flex items-center gap-2">
              <Moon className="w-4 h-4" />
              <Label htmlFor="darkMode">Dark mode</Label>
            </div>
            <Switch 
              id="darkMode"
              checked={appearance.darkMode}
              onCheckedChange={handleThemeChange}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Layout</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="compactMode">Compact mode</Label>
            <Switch 
              id="compactMode"
              checked={appearance.compactMode}
              onCheckedChange={(checked) => setAppearance(prev => ({ ...prev, compactMode: checked }))}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="showAnimations">Show animations</Label>
            <Switch 
              id="showAnimations"
              checked={appearance.showAnimations}
              onCheckedChange={(checked) => setAppearance(prev => ({ ...prev, showAnimations: checked }))}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Brand Colors</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {colorOptions.map((color) => (
            <button
              key={color.value}
              onClick={() => setAppearance(prev => ({ ...prev, primaryColor: color.value }))}
              className={`p-3 rounded-lg border-2 transition-colors ${
                appearance.primaryColor === color.value
                  ? 'border-gray-900 bg-gray-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: color.value }}
                />
                <span className="text-sm font-medium">{color.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} className="primary-gradient">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
}
