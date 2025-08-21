import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Save, Bell } from "lucide-react";

export default function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    lowStock: true,
    newOrders: true,
    syncFailures: true,
    dailyReports: false,
    weeklyReports: true,
    systemUpdates: true
  });

  const handleSave = () => {
    console.log('Saving notification settings:', notifications);
  };

  const updateNotification = (key, value) => {
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notification Preferences
        </h3>
        <p className="text-gray-600 mb-6">Choose what notifications you want to receive</p>
      </div>

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Inventory Alerts</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="lowStock">Low stock alerts</Label>
            <Switch 
              id="lowStock"
              checked={notifications.lowStock}
              onCheckedChange={(checked) => updateNotification('lowStock', checked)}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Order Notifications</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="newOrders">New order notifications</Label>
            <Switch 
              id="newOrders"
              checked={notifications.newOrders}
              onCheckedChange={(checked) => updateNotification('newOrders', checked)}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">System Notifications</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="syncFailures">Sync failure alerts</Label>
            <Switch 
              id="syncFailures"
              checked={notifications.syncFailures}
              onCheckedChange={(checked) => updateNotification('syncFailures', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="systemUpdates">System update notifications</Label>
            <Switch 
              id="systemUpdates"
              checked={notifications.systemUpdates}
              onCheckedChange={(checked) => updateNotification('systemUpdates', checked)}
            />
          </div>
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h4 className="font-medium text-gray-900">Reports</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label htmlFor="dailyReports">Daily sales reports</Label>
            <Switch 
              id="dailyReports"
              checked={notifications.dailyReports}
              onCheckedChange={(checked) => updateNotification('dailyReports', checked)}
            />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="weeklyReports">Weekly performance reports</Label>
            <Switch 
              id="weeklyReports"
              checked={notifications.weeklyReports}
              onCheckedChange={(checked) => updateNotification('weeklyReports', checked)}
            />
          </div>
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