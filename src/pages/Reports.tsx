import React, { useState, useEffect } from "react";
import { Invoice } from "@/entities/Invoice";
import { Product } from "@/entities/Product";
import { Customer } from "@/entities/Customer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, Download, TrendingUp, DollarSign, Calendar, Users } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";
import { format, subDays, startOfDay, endOfDay } from "date-fns";

import ReportFilters from "../components/reports/ReportFilters";
import SalesChart from "../components/reports/SalesChart";
import ProductPerformance from "../components/reports/ProductPerformance";
import CustomerAnalytics from "../components/reports/CustomerAnalytics";

const COLORS = ['#49A00B', '#2D5016', '#E8F5E8', '#10B981', '#F59E0B', '#EF4444'];

export default function ReportsPage() {
  const [invoices, setInvoices] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [dateRange, setDateRange] = useState('7days');
  const [reportType, setReportType] = useState('sales');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadReportData();
  }, []);

  const loadReportData = async () => {
    setIsLoading(true);
    try {
      const [invoicesData, productsData, customersData] = await Promise.all([
        Invoice.list('-created_date'),
        Product.list(),
        Customer.list()
      ]);
      
      setInvoices(invoicesData);
      setProducts(productsData);
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading report data:", error);
    }
    setIsLoading(false);
  };

  const getFilteredData = () => {
    const days = {
      '7days': 7,
      '30days': 30,
      '90days': 90,
      '365days': 365
    };
    
    const cutoffDate = subDays(new Date(), days[dateRange] || 7);
    return invoices.filter(invoice => 
      new Date(invoice.created_date) >= cutoffDate && invoice.status === 'paid'
    );
  };

  const getSalesData = () => {
    const filteredInvoices = getFilteredData();
    const salesByDate = {};
    
    filteredInvoices.forEach(invoice => {
      const date = format(new Date(invoice.created_date), 'MMM dd');
      salesByDate[date] = (salesByDate[date] || 0) + (invoice.total_amount || 0);
    });

    return Object.entries(salesByDate).map(([date, amount]) => ({
      date,
      amount: parseFloat(amount.toFixed(2))
    }));
  };

  const getTopProducts = () => {
    const productSales = {};
    const filteredInvoices = getFilteredData();
    
    filteredInvoices.forEach(invoice => {
      invoice.items?.forEach(item => {
        const productName = item.product_name || 'Unknown';
        productSales[productName] = (productSales[productName] || 0) + (item.total || 0);
      });
    });

    return Object.entries(productSales)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 5)
      .map(([name, sales]) => ({ name, sales: parseFloat(sales.toFixed(2)) }));
  };

  const getCustomerInsights = () => {
    const filteredInvoices = getFilteredData();
    const customerData = {};
    
    filteredInvoices.forEach(invoice => {
      const customerName = invoice.customer_name || 'Walk-in';
      if (!customerData[customerName]) {
        customerData[customerName] = { orders: 0, total: 0 };
      }
      customerData[customerName].orders++;
      customerData[customerName].total += invoice.total_amount || 0;
    });

    return Object.entries(customerData)
      .sort(([,a], [,b]) => b.total - a.total)
      .slice(0, 5)
      .map(([name, data]) => ({
        name,
        orders: data.orders,
        total: parseFloat(data.total.toFixed(2))
      }));
  };

  const exportReport = () => {
    const data = {
      sales: getSalesData(),
      products: getTopProducts(),
      customers: getCustomerInsights(),
      period: dateRange,
      generatedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `report-${format(new Date(), 'yyyy-MM-dd')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const totalRevenue = getFilteredData().reduce((sum, inv) => sum + (inv.total_amount || 0), 0);
  const totalOrders = getFilteredData().length;
  const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <BarChart3 className="w-8 h-8 text-green-600" />
              Business Reports
            </h1>
            <p className="text-gray-500 mt-1">Analyze your business performance</p>
          </div>
          <Button onClick={exportReport} variant="outline" className="gap-2">
            <Download className="w-4 h-4" />
            Export Report
          </Button>
        </div>

        {/* Filters */}
        <ReportFilters
          dateRange={dateRange}
          onDateRangeChange={setDateRange}
          reportType={reportType}
          onReportTypeChange={setReportType}
        />

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="glass-effect shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">${totalRevenue.toFixed(2)}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-gray-900">{totalOrders}</p>
                </div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect shadow-lg border-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg Order Value</p>
                  <p className="text-2xl font-bold text-gray-900">${avgOrderValue.toFixed(2)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Grid */}
        <div className="grid lg:grid-cols-2 gap-6">
          <SalesChart data={getSalesData()} isLoading={isLoading} />
          <ProductPerformance data={getTopProducts()} isLoading={isLoading} />
        </div>

        <div className="mt-6">
          <CustomerAnalytics data={getCustomerInsights()} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}