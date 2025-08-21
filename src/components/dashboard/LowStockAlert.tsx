import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, Package, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function LowStockAlert({ products, isLoading }) {
  if (isLoading) {
    return (
      <Card className="glass-effect shadow-lg border-0">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            Low Stock Alert
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="space-y-1">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-16" />
              </div>
              <Skeleton className="h-6 w-12 rounded-full" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-effect shadow-lg border-0">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          Low Stock Alert
          {products.length > 0 && (
            <Badge variant="destructive" className="ml-2">{products.length}</Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        {products.length === 0 ? (
          <div className="text-center py-6 text-gray-500">
            <Package className="w-8 h-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">All products well stocked</p>
          </div>
        ) : (
          <div className="space-y-3">
            {products.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-red-50/50 rounded-lg border border-red-100">
                <div>
                  <p className="font-medium text-gray-900 text-sm">{product.name}</p>
                  <p className="text-xs text-gray-500">
                    Stock: {product.stock_quantity} / Min: {product.min_stock}
                  </p>
                </div>
                <Badge variant="destructive" className="text-xs">
                  {product.stock_quantity}
                </Badge>
              </div>
            ))}
            {products.length > 5 && (
              <p className="text-xs text-gray-500 text-center">
                +{products.length - 5} more items
              </p>
            )}
            <Link to={createPageUrl("Products")} className="block pt-2">
              <Button variant="outline" size="sm" className="w-full gap-2">
                <ExternalLink className="w-3 h-3" />
                Manage Stock
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}