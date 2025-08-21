import React, { useState, useEffect } from "react";
import type { User } from "@/entities/User"; // Add 'type' keyword for type imports
import { UserAPI } from "@/entities/User"; // Regular import for values
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, UserIcon } from "lucide-react";

import UserForm from "@/components/users/UserForm";
import UserList from "@/components/users/UserList";

export default function UserManagementPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const usersData = await UserAPI.list('-created_date');
      setUsers(usersData);
    } catch (error) {
      console.error("Error loading users:", error);
    }
    setIsLoading(false);
  };

  const handleSaveUser = async (userData: Partial<User>) => {
    try {
      if (editingUser && editingUser.id) {
        await UserAPI.update(editingUser.id, userData);
      } else {
        // For new users, use the invite method
        if (userData.email) {
          await UserAPI.invite(userData.email, userData.role);
        }
      }
      
      setShowForm(false);
      setEditingUser(null);
      loadUsers(); // Refresh the list
    } catch (error) {
      console.error("Error saving user:", error);
    }
  };

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const filteredUsers = users.filter(user => {
    return !searchTerm || 
      user.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <UserIcon className="w-8 h-8 text-green-600" />
              User Management
            </h1>
            <p className="text-gray-500 mt-1">Manage user accounts and permissions</p>
          </div>
          <Button 
            onClick={() => { setEditingUser(null); setShowForm(true); }}
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:opacity-90 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            Invite User
          </Button>
        </div>

        {/* User Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden">
              <UserForm
                user={editingUser}
                onSave={handleSaveUser}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </div>
        )}

        {/* Search */}
        <Card className="bg-white bg-opacity-70 backdrop-blur-sm shadow-lg border-0 mb-6">
          <CardContent className="p-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search users by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* User List */}
        <UserList
          users={filteredUsers}
          isLoading={isLoading}
          onEdit={handleEditUser}
        />
      </div>
    </div>
  );
}
