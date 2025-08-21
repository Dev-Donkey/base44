import React from 'react';
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp } from "lucide-react";

const colorClasses = {
  primary: {
    bg: 'bg-green-500',
    light: 'bg-green-50',
    text: 'text-green-600'
  },
  blue: {
    bg: 'bg-blue-500', 
    light: 'bg-blue-50',
    text: 'text-blue-600'
  },
  purple: {
    bg: 'bg-purple-500',
    light: 'bg-purple-50', 
    text: 'text-purple-600'
  },
  orange: {
    bg: 'bg-orange-500',
    light: 'bg-orange-50',
    text: 'text-orange-600'
  }
};

export default function StatsCard({ title, value, icon: Icon, color, trend, isLoading }) {
  const colors = colorClasses[color] || colorClasses.primary;

  if (isLoading) {
    return (
      <Card className="glass-effect shadow-lg border-0">
        <CardHeader className="p-6">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-8 w-16" />
            </div>
            <Skeleton className="w-12 h-12 rounded-xl" />
          </div>
          <Skeleton className="h-3 w-20 mt-4" />
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="glass-effect shadow-lg border-0 hover:shadow-xl transition-all duration-300">
      <CardHeader className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          </div>
          <div className={`p-3 rounded-xl ${colors.light}`}>
            <Icon className={`w-6 h-6 ${colors.text}`} />
          </div>
        </div>
        {trend && (
          <div className="flex items-center mt-4">
            <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
            <span className="text-sm text-gray-500">{trend}</span>
          </div>
        )}
      </CardHeader>
    </Card>
  );
}