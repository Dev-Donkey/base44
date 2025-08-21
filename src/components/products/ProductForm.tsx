import React, { useState, useEffect } from 'react';
import type { Product } from "@/entities/Product"; // Import the correct type
import { CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { X, Save, Upload, Image as ImageIcon } from "lucide-react";
// import { UploadFile } from "@/integrations/Core";

interface ProductFormProps {
  product?: Product | null;
  onSave: (productData: Partial<Product>) => void;
  onCancel: () => void;
  allCategories: string[];
}

export default function ProductForm({ product, onSave, onCancel, allCategories }: ProductFormProps) {
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    sku: '',
    category: '',
    price: 0,
    cost: 0,
    stock_quantity: 0,
    min_stock: 0,
    image_url: '',
    is_active: true
  });
  const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        sku: product.sku || '',
        category: product.category || '',
        price: product.price || 0,
        cost: product.cost || 0,
        stock_quantity: product.stock_quantity || 0,
        min_stock: product.min_stock || 0,
        image_url: product.image_url || '',
        is_active: product.is_active !== undefined ? product.is_active : true,
        barcode: product.barcode || '',
        branch_id: product.branch_id || '',
        created_date: product.created_date || ''
      });
    }
  }, [product]);

  const handleInputChange = (field: keyof Product, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;

  // Validate file size (e.g., 5MB limit)
  if (file.size > 5 * 1024 * 1024) {
    alert('File size must be less than 5MB');
    return;
  }

  setIsUploading(true);
  
  try {
    // Create form data to send to your backend
    const formData = new FormData();
    formData.append('image', file);
    
    // Replace with your actual upload endpoint
    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    
    const data = await response.json();
    handleInputChange('image_url', data.fileUrl); // Assuming backend returns { fileUrl: string }
    
  } catch (error) {
    console.error("Error uploading image:", error);
    alert('Failed to upload image');
  }
  
  setIsUploading(false);
};
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="h-full flex flex-col">
      <form onSubmit={handleSubmit} className="flex-1 overflow-auto">
        <CardHeader className="flex flex-row items-center justify-between border-b sticky top-0 bg-white z-10">
          <CardTitle className="text-xl font-bold">
            {product ? 'Edit Product' : 'New Product'}
          </CardTitle>
          <Button variant="ghost" size="icon" type="button" onClick={onCancel}>
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <div className="flex items-center space-x-4">
            <div className="w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
              {formData.image_url ? (
                <img src={formData.image_url} alt={formData.name} className="w-full h-full object-cover" />
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-400" />
              )}
            </div>
            <div>
              <Label htmlFor="image-upload" className="cursor-pointer inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <Upload className="w-4 h-4 mr-2"/>
                {isUploading ? 'Uploading...' : 'Upload Image'}
              </Label>
              <input 
                id="image-upload" 
                type="file" 
                className="hidden" 
                onChange={handleImageUpload} 
                accept="image/*" 
                disabled={isUploading}
              />
              <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 5MB.</p>
            </div>
          </div>
        
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input 
                id="name" 
                value={formData.name || ''} 
                onChange={(e) => handleInputChange('name', e.target.value)} 
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input 
                id="sku" 
                value={formData.sku || ''} 
                onChange={(e) => handleInputChange('sku', e.target.value)} 
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input 
              id="category" 
              list="categories" 
              value={formData.category || ''} 
              onChange={(e) => handleInputChange('category', e.target.value)} 
            />
            <datalist id="categories">
              {allCategories.map(cat => (
                <option key={cat} value={cat} />
              ))}
            </datalist>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Price</Label>
              <Input 
                id="price" 
                type="number" 
                step="0.01" 
                value={formData.price || 0} 
                onChange={(e) => handleInputChange('price', parseFloat(e.target.value) || 0)} 
                required 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cost">Cost</Label>
              <Input 
                id="cost" 
                type="number" 
                step="0.01" 
                value={formData.cost || 0} 
                onChange={(e) => handleInputChange('cost', parseFloat(e.target.value) || 0)} 
              />
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="stock_quantity">Stock Quantity</Label>
              <Input 
                id="stock_quantity" 
                type="number" 
                value={formData.stock_quantity || 0} 
                onChange={(e) => handleInputChange('stock_quantity', parseInt(e.target.value) || 0)} 
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="min_stock">Minimum Stock</Label>
              <Input 
                id="min_stock" 
                type="number" 
                value={formData.min_stock || 0} 
                onChange={(e) => handleInputChange('min_stock', parseInt(e.target.value) || 0)} 
                required
              />
            </div>
          </div>

          {/* Optional fields */}
          <div className="space-y-2">
            <Label htmlFor="barcode">Barcode (Optional)</Label>
            <Input 
              id="barcode" 
              value={formData.barcode || ''} 
              onChange={(e) => handleInputChange('barcode', e.target.value)} 
            />
          </div>

          <div className="flex items-center justify-between">
            <Label htmlFor="is_active">Product Active</Label>
            <Switch 
              id="is_active" 
              checked={formData.is_active || false} 
              onCheckedChange={(checked) => handleInputChange('is_active', checked)} 
            />
          </div>
        </CardContent>

        <div className="p-6 border-t bg-gray-50 flex justify-end gap-3 sticky bottom-0">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" className="primary-gradient">
            <Save className="w-4 h-4 mr-2" />
            Save Product
          </Button>
        </div>
      </form>
    </div>
  );
}