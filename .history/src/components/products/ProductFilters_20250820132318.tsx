import React from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ProductFiltersProps {
  filters: {
    category: string;
    stock_status: string;
  };
  onFilterChange: React.Dispatch<React.SetStateAction<Filters>>;
  allCategories: string[];
}

export default function ProductFilters({ filters, onFilterChange, allCategories }: ProductFiltersProps) {
  const handleFilterChange = (type: keyof typeof filters, value: string) => {
    onFilterChange((prev: any) => ({ ...prev, [type]: value }));
  };

  return (
    <div className="flex items-center gap-3">
      <Select 
        value={filters.category} 
        onValueChange={(value: string) => handleFilterChange('category', value)}
      >
        <SelectTrigger className="w-40 h-12">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          {allCategories.map((cat: string) => (
            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select 
        value={filters.stock_status} 
        onValueChange={(value: string) => handleFilterChange('stock_status', value)}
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