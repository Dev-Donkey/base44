import React, { useState, useEffect } from "react";
import { Branch } from "@/entities/Branch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, Building } from "lucide-react";

import BranchForm from "../components/branches/BranchForm";
import BranchList from "../components/branches/BranchList";

export default function BranchesPage() {
  const [branches, setBranches] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadBranches();
  }, []);

  const loadBranches = async () => {
    setIsLoading(true);
    try {
      const branchesData = await Branch.list('-created_date');
      setBranches(branchesData);
    } catch (error) {
      console.error("Error loading branches:", error);
    }
    setIsLoading(false);
  };

  const handleSaveBranch = async (branchData) => {
    try {
      if (editingBranch) {
        await Branch.update(editingBranch.id, branchData);
      } else {
        await Branch.create(branchData);
      }
      
      setShowForm(false);
      setEditingBranch(null);
      loadBranches();
    } catch (error) {
      console.error("Error saving branch:", error);
    }
  };

  const handleEditBranch = (branch) => {
    setEditingBranch(branch);
    setShowForm(true);
  };

  const handleDeleteBranch = async (branchId) => {
    try {
      await Branch.delete(branchId);
      loadBranches();
    } catch (error) {
      console.error("Error deleting branch:", error);
    }
  };

  const filteredBranches = branches.filter(branch => {
    return !searchTerm || 
      branch.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      branch.address?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Building className="w-8 h-8 text-green-600" />
              Branch Management
            </h1>
            <p className="text-gray-500 mt-1">Manage your business locations</p>
          </div>
          <Button 
            onClick={() => { setEditingBranch(null); setShowForm(true); }}
            className="primary-gradient hover:opacity-90 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Branch
          </Button>
        </div>

        {/* Branch Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden">
              <BranchForm
                branch={editingBranch}
                onSave={handleSaveBranch}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </div>
        )}

        {/* Search */}
        <Card className="glass-effect shadow-lg border-0 mb-6">
          <CardContent className="p-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search branches by name or address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Branch List */}
        <BranchList
          branches={filteredBranches}
          isLoading={isLoading}
          onEdit={handleEditBranch}
          onDelete={handleDeleteBranch}
        />
      </div>
    </div>
  );
}