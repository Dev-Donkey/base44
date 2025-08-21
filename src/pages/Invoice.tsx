import React, { useState, useEffect } from "react";
import { Invoice } from "@/entities/Invoice";
import { Product } from "@/entities/Product"; 
import { Customer } from "@/entities/Customer";
import { User } from "@/entities/User";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter, Receipt, Eye } from "lucide-react";
import { format } from "date-fns";

import InvoiceForm from "../components/invoices/InvoiceForm";
import InvoiceList from "../components/invoices/InvoiceList";
import InvoiceFilters from "../components/invoices/InvoiceFilters";

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    payment_status: "all",
    date_range: "all"
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [invoicesData, productsData, customersData, currentUser] = await Promise.all([
        Invoice.list('-created_date'),
        Product.list(),
        Customer.list(),
        User.me()
      ]);
      
      setInvoices(invoicesData);
      setProducts(productsData);
      setCustomers(customersData);
      setUser(currentUser);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const handleSaveInvoice = async (invoiceData) => {
    try {
      if (editingInvoice) {
        await Invoice.update(editingInvoice.id, invoiceData);
      } else {
        // Generate invoice number
        const invoiceNumber = `INV-${Date.now()}`;
        await Invoice.create({
          ...invoiceData,
          invoice_number: invoiceNumber,
          waiter_id: user.id,
          waiter_name: user.full_name,
          invoice_date: format(new Date(), 'yyyy-MM-dd')
        });
      }
      
      setShowForm(false);
      setEditingInvoice(null);
      loadData();
    } catch (error) {
      console.error("Error saving invoice:", error);
    }
  };

  const handleEditInvoice = (invoice) => {
    setEditingInvoice(invoice);
    setShowForm(true);
  };

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = !searchTerm || 
      invoice.invoice_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.customer_name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filters.status === "all" || invoice.status === filters.status;
    const matchesPayment = filters.payment_status === "all" || invoice.payment_status === filters.payment_status;
    
    return matchesSearch && matchesStatus && matchesPayment;
  });

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Receipt className="w-8 h-8 text-green-600" />
              Orders & Invoices
            </h1>
            <p className="text-gray-500 mt-1">Manage your orders and invoicing</p>
          </div>
          <Button 
            onClick={() => setShowForm(true)}
            className="primary-gradient hover:opacity-90 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Order
          </Button>
        </div>

        {/* Invoice Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <InvoiceForm
                invoice={editingInvoice}
                products={products}
                customers={customers}
                onSave={handleSaveInvoice}
                onCancel={() => {
                  setShowForm(false);
                  setEditingInvoice(null);
                }}
              />
            </div>
          </div>
        )}

        {/* Search and Filters */}
        <Card className="glass-effect shadow-lg border-0 mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search by invoice number or customer..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <InvoiceFilters filters={filters} onFilterChange={setFilters} />
            </div>
          </CardContent>
        </Card>

        {/* Invoice List */}
        <InvoiceList
          invoices={filteredInvoices}
          isLoading={isLoading}
          onEdit={handleEditInvoice}
        />
      </div>
    </div>
  );
}