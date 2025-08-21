import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RefreshCw, Eye, Receipt, User } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const statusColors = {
  draft: "bg-gray-100 text-gray-800",
  sent: "bg-blue-100 text-blue-800", 
  paid: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800"
};

const paymentStatusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  paid: "bg-green-100 text-green-800",
  partial: "bg-orange-100 text-orange-800",
  refunded: "bg-red-100 text-red-800"
};

export default function RecentOrders({ orders, isLoading, onRefresh }) {
  if (isLoading) {
    return (
      <Card className="glass-effect shadow-lg border-0">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-xl font-bold">Recent Orders</CardTitle>
          <Skeleton className="w-8 h-8 rounded" />
        </CardHeader>
        <CardContent className="space-y-4">
          {Array(5).fill(0).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-16 ml-auto" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-effect shadow-lg border-0">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <CardTitle className="text-xl font-bold flex items-center gap-2">
          <Receipt className="w-5 h-5 text-green-600" />
          Recent Orders
        </CardTitle>
        <Button variant="outline" size="icon" onClick={onRefresh}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </CardHeader>
      <CardContent>
        {orders.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Receipt className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>No orders yet</p>
            <Link to={createPageUrl("Invoices")} className="inline-block mt-2">
              <Button variant="outline" size="sm">Create First Order</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gray-50/50 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900">#{order.invoice_number}</p>
                    <Badge className={statusColors[order.status]}>{order.status}</Badge>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    {order.customer_name && (
                      <div className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {order.customer_name}
                      </div>
                    )}
                    <span>{format(new Date(order.created_date), "MMM d, HH:mm")}</span>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <p className="font-bold text-lg text-gray-900">${order.total_amount?.toFixed(2)}</p>
                  <Badge className={paymentStatusColors[order.payment_status]}>
                    {order.payment_status}
                  </Badge>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t">
              <Link to={createPageUrl("Invoices")}>
                <Button variant="outline" className="w-full gap-2">
                  <Eye className="w-4 h-4" />
                  View All Orders
                </Button>
              </Link>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}