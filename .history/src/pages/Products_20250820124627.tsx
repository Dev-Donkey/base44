import React, { useState, useEffect } from "react";
import type { Product as FixedProduct } from "@/entities/Product"; // Rename import to avoid conflict
import { ProductAPI } from "@/entities/Product";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Search, Package } from "lucide-react";

// Import the missing components 
import ProductForm from "../components/products/ProductForm";
import ProductList from "../components/products/ProductList";
import ProductFilters from "../components/products/ProductFilters";

interface Filters {
  category: string;
  stock_status: string;
}

// Define a local compatible type based on the unchangeable interface
type Product = FixedProduct;

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState<Filters>({
    category: "all",
    stock_status: "all"
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const productsData = await ProductAPI.list('-created_date');
      setProducts(productsData);
    } catch (error) {
      console.error("Error loading products:", error);
    }
    setIsLoading(false);
  };

  const handleSaveProduct = async (productData: Partial<Product>) => {
    try {
      if (editingProduct && editingProduct.id) {
        await ProductAPI.update(editingProduct.id, productData);
      } else {
        await ProductAPI.create(productData);
      }
      
      setShowForm(false);
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDeleteProduct = async (id: string | number) => {
    try {
      // Convert to string if it's a number (to match the fixed API)
      const productId = typeof id === 'number' ? id.toString() : id;
      await ProductAPI.delete(productId);
      loadProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = !searchTerm || 
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.sku?.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Handle optional category - 'all' should match products without category too
    const matchesCategory = filters.category === "all" || product.category === filters.category;
    
    const matchesStock = filters.stock_status === "all" || 
      (filters.stock_status === "in_stock" && product.stock_quantity > 0) ||
      (filters.stock_status === "low_stock" && product.stock_quantity <= product.min_stock && product.stock_quantity > 0) ||
      (filters.stock_status === "out_of_stock" && product.stock_quantity === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });

  // Handle optional categories - filter out undefined and ensure 'all' is included
  const allCategories = ["all", ...new Set(products.map(p => p.category).filter((cat): cat is string => !!cat))];

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Package className="w-8 h-8 text-green-600" />
              Product Management
            </h1>
            <p className="text-gray-500 mt-1">Add, edit, and manage your products</p>
          </div>
          <Button 
            onClick={() => { setEditingProduct(null); setShowForm(true); }}
            className="primary-gradient hover:opacity-90 shadow-lg"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Product
          </Button>
        </div>

        {/* Product Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
              <ProductForm
                product={editingProduct}
                onSave={handleSaveProduct}
                onCancel={() => setShowForm(false)}
                allCategories={allCategories.filter(cat => cat !== "all")}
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
                  placeholder="Search by product name or SKU..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <ProductFilters 
                filters={filters} 
                onFilterChange={setFilters}
                allCategories={allCategories}
              />
            </div>
          </CardContent>
        </Card>

        {/* Product List */}
        <ProductList
          products={filteredProducts}
          isLoading={isLoading}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />
      </div>
    </div>
  );
}