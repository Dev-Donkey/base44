import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function ProductFilters({ filters, onFilterChange, allCategories }) {
  const handleFilterChange = (type, value) => {
    onFilterChange(prev => ({ ...prev, [type]: value }));
  };

  return (
    <div className="flex items-center gap-3">
      <Select 
        value={filters.category} 
        onValueChange={(value) => handleFilterChange('category', value)}
      >
        <SelectTrigger className="w-40 h-12">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {allCategories.map(cat => (
            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select 
        value={filters.stock_status} 
        onValueChange={(value) => handleFilterChange('stock_status', value)}
      >
        <SelectTrigger className="w-40 h-12">
          <SelectValue placeholder="Stock Status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Stock Statuses</SelectItem>
          <SelectItem value="in_stock">In Stock</SelectItem>
          <SelectItem value="low_stock">Low Stock</SelectItem>
          <SelectItem value="out_of_stock">Out of Stock</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}