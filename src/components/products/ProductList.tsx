import React from 'react';
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Package, Edit, Trash2, Image as ImageIcon } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Define the Product type
interface Product {
  id: string | number;
  name: string;
  category: string;
  sku?: string;
  price?: number;
  stock_quantity: number;
  min_stock: number;
  image_url?: string;
  is_active?: boolean;
}

// Define the component props
interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  onEdit: (product: Product) => void;
  onDelete: (id: string | number) => void;
}

export default function ProductList({ products, isLoading, onEdit, onDelete }: ProductListProps) {
  const getStockBadge = (product: Product) => {
    if (product.stock_quantity <= 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    }
    if (product.stock_quantity <= product.min_stock) {
      return <Badge variant="outline" className="text-orange-600 border-orange-200">Low Stock</Badge>;
    }
    return <Badge variant="secondary" className="bg-green-100 text-green-800">In Stock</Badge>;
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Array(8).fill(0).map((_, i) => (
          <Card key={i} className="p-4 space-y-3">
            <Skeleton className="h-32 w-full rounded-lg" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <div className="flex justify-between items-center pt-2">
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-6 w-1/4 rounded-full" />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div>
      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-500 glass-effect rounded-2xl">
          <Package className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-lg font-medium mb-2">No products found</h3>
          <p>Create your first product to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden glass-effect shadow-lg border-0 hover:shadow-xl transition-all duration-300 flex flex-col">
              <div className="h-40 bg-gray-100 flex items-center justify-center">
                {product.image_url ? (
                  <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="w-12 h-12 text-gray-300" />
                )}
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg text-gray-900">{product.name}</h3>
                    {product.is_active ? getStockBadge(product) : <Badge variant="secondary">Inactive</Badge>}
                  </div>
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <p className="text-xs text-gray-400">SKU: {product.sku || 'N/A'}</p>
                </div>
                <div className="flex justify-between items-end mt-4">
                  <p className="text-2xl font-bold text-green-600">${product.price?.toFixed(2)}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="icon" onClick={() => onEdit(product)}><Edit className="w-4 h-4" /></Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="icon" className="bg-red-500/10 text-red-600 hover:bg-red-500/20"><Trash2 className="w-4 h-4" /></Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This will permanently delete "{product.name}". This action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(product.id)} className="bg-red-600 hover:bg-red-700">Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}