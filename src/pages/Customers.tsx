import React, { useState, useEffect } from "react";
import { Customer } from "@/entities/Customer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, Users } from "lucide-react";

import CustomerForm from "../components/customers/CustomerForm";
import CustomerList from "../components/customers/CustomerList";

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    setIsLoading(true);
    try {
      const customersData = await Customer.list('-created_date');
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading customers:", error);
    }
    setIsLoading(false);
  };

  const handleSaveCustomer = async (customerData) => {
    try {
      if (editingCustomer) {
        await Customer.update(editingCustomer.id, customerData);
      } else {
        await Customer.create(customerData);
      }
      
      setShowForm(false);
      setEditingCustomer(null);
      loadCustomers();
    } catch (error) {
      console.error("Error saving customer:", error);
    }
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setShowForm(true);
  };

  const handleDeleteCustomer = async (customerId) => {
    try {
      await Customer.delete(customerId);
      loadCustomers();
    } catch (error) {
      console.error("Error deleting customer:", error);
    }
  };

  const filteredCustomers = customers.filter(customer => {
    return !searchTerm || 
      customer.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Users className="w-8 h-8 text-green-600" />
              Customer Management
            </h1>
            <p className="text-gray-500 mt-1">View, add, and manage your customers</p>
          </div>
          <Button 
            onClick={() => { setEditingCustomer(null); setShowForm(true); }}
            className="primary-gradient hover:opacity-90 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Customer
          </Button>
        </div>

        {/* Customer Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-hidden">
              <CustomerForm
                customer={editingCustomer}
                onSave={handleSaveCustomer}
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
                placeholder="Search by name, email, or phone..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
          </CardContent>
        </Card>

        {/* Customer List */}
        <CustomerList
          customers={filteredCustomers}
          isLoading={isLoading}
          onEdit={handleEditCustomer}
          onDelete={handleDeleteCustomer}
        />
      </div>
    </div>
  );
}