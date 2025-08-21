export interface Product {
  id?: string;
  name: string;
  sku?: string;
  barcode?: string;
  category: string;
  price: number;
  cost?: number;
  stock_quantity: number;
  min_stock: number;
  branch_id?: string;
  is_active: boolean;
  image_url?: string;
  created_date?: string;
}

// Mock API methods - replace with your actual implementation
export const ProductAPI = {
  list: async (sort?: string): Promise<Product[]> => {
    // Replace with your actual API call
    try {
      const response = await fetch('/api/products');
      return await response.json();
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  },
  
  create: async (productData: Partial<Product>): Promise<Product> => {
    // Replace with your actual API call
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      return await response.json();
    } catch (error) {
      console.error("Error creating product:", error);
      throw error;
    }
  },
  
  update: async (id: string, productData: Partial<Product>): Promise<Product> => {
    // Replace with your actual API call
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(productData),
      });
      return await response.json();
    } catch (error) {
      console.error("Error updating product:", error);
      throw error;
    }
  },
  
  delete: async (id: string): Promise<void> => {
    // Replace with your actual API call
    try {
      await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });
    } catch (error) {
      console.error("Error deleting product:", error);
      throw error;
    }
  }
};