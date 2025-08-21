
import React, { useState, useEffect } from "react";
import type { User } from "@/entities/User";
import type { Invoice } from "@/entities/Invoice"; 
import type { Product } from "@/entities/Product";
import type { Customer } from "@/entities/Customer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils/url";
import { 
  DollarSign, 
  Receipt, 
  Package, 
  Users, 
  TrendingUp, 
  AlertTriangle,
  Plus,
  Eye
} from "lucide-react";
import { format } from "date-fns";

import StatsCard from "../components/dashboard/StatsCard";
import RecentOrders from "../components/dashboard/RecentOrders";
import LowStockAlert from "../components/dashboard/LowStockAlert";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalCustomers: 0
  });
  const [recentInvoices, setRecentInvoices] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [currentUser, invoices, products, customers] = await Promise.all([
        User.me(),
        Invoice.list('-created_date', 10),
        Product.list(),
        Customer.list()
      ]);

      setUser(currentUser);
      setRecentInvoices(invoices);

      // Calculate stats
      const totalRevenue = invoices.reduce((sum, inv) => sum + (inv.total_amount || 0), 0);
      const lowStock = products.filter(p => p.stock_quantity <= p.min_stock && p.is_active);
      
      setStats({
        totalRevenue,
        totalOrders: invoices.length,
        totalProducts: products.filter(p => p.is_active).length,
        totalCustomers: customers.length
      });

      setLowStockProducts(lowStock);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const getRoleBasedGreeting = () => {
    if (!user) return "Welcome";
    const time = new Date().getHours();
    const greeting = time < 12 ? "Good morning" : time < 18 ? "Good afternoon" : "Good evening";
    const roleName = user.role === 'admin' ? 'SuperUser' : user.role === 'user' ? 'Team Member' : user.role;
    return `${greeting}, ${user.full_name} (${roleName})`;
  };

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-4xl font-bold">
              {getRoleBasedGreeting()}
            </h1>
            <p className="text-gray-500 mt-2">
              {format(new Date(), "EEEE, MMMM do, yyyy")}
            </p>
          </div>
          <Link to={createPageUrl("Invoices")}>
            <Button className="primary-gradient hover:opacity-90 transition-opacity shadow-lg w-full md:w-auto">
              <Plus className="w-5 h-5 mr-2" />
              New Order
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <StatsCard
            title="Total Revenue"
            value={`$${stats.totalRevenue.toFixed(2)}`}
            icon={DollarSign}
            color="primary"
            trend="+12% from last month"
            isLoading={isLoading}
          />
          <StatsCard
            title="Total Orders"
            value={stats.totalOrders}
            icon={Receipt}
            color="blue"
            trend="+8 new today"
            isLoading={isLoading}
          />
          <StatsCard
            title="Active Products"
            value={stats.totalProducts}
            icon={Package}
            color="purple"
            trend={`${lowStockProducts.length} low stock`}
            isLoading={isLoading}
          />
          <StatsCard
            title="Total Customers"
            value={stats.totalCustomers}
            icon={Users}
            color="orange"
            trend="+3 new this week"
            isLoading={isLoading}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2">
            <RecentOrders 
              orders={recentInvoices}
              isLoading={isLoading}
              onRefresh={loadDashboardData}
            />
          </div>

          {/* Sidebar Content */}
          <div className="space-y-6">
            {/* Low Stock Alert */}
            <LowStockAlert 
              products={lowStockProducts}
              isLoading={isLoading}
            />

            {/* Quick Actions */}
            <Card className="glass-effect shadow-lg border-0">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link to={createPageUrl("Products")} className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 hover:bg-gray-50">
                    <Package className="w-4 h-4" />
                    Manage Products
                  </Button>
                </Link>
                <Link to={createPageUrl("Customers")} className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 hover:bg-gray-50">
                    <Users className="w-4 h-4" />
                    View Customers
                  </Button>
                </Link>
                <Link to={createPageUrl("Reports")} className="block">
                  <Button variant="outline" className="w-full justify-start gap-3 hover:bg-gray-50">
                    <Eye className="w-4 h-4" />
                    View Reports
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
