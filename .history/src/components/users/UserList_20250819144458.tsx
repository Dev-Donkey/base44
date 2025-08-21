import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { UserIcon, Edit, Mail, Phone, Shield, User, Clock } from "lucide-react";
import { format } from "date-fns";

export default function UserList({ users, isLoading, onEdit }) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        {Array(5).fill(0).map((_, i) => (
          <Card key={i} className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Skeleton className="w-12 h-12 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>
              <Skeleton className="h-8 w-20" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div>
      {users.length === 0 ? (
        <div className="text-center py-16 text-gray-500 glass-effect rounded-2xl">
          <UserIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium mb-2">No users found</h3>
          <p>Invite your first team member to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <Card key={user.id} className="glass-effect shadow-lg border-0 hover:shadow-xl transition-all duration-300 p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold text-xl">
                    {user.full_name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                      {user.full_name}
                      <Badge variant={user.role === 'admin' ? 'default' : 'secondary'} className="text-xs">
                        {user.role === 'admin' ? (
                          <><Shield className="w-3 h-3 mr-1" />SuperUser</>
                        ) : (
                          <><User className="w-3 h-3 mr-1" />Staff</>
                        )}
                      </Badge>
                      <Badge variant={user.is_active ? 'secondary' : 'destructive'} className="text-xs">
                        {user.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                      <div className="flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {user.email}
                      </div>
                      {user.phone && (
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {user.phone}
                        </div>
                      )}
                      {user.last_login && (
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Last login: {format(new Date(user.last_login), "MMM d, yyyy")}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" onClick={() => onEdit(user)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}