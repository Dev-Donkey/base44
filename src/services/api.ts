// src/services/api.ts
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

async function apiRequest(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

// User API
export const UserAPI = {
  me: () => apiRequest('/users/me'),
};

// Invoice API
export const InvoiceAPI = {
  list: (sort = '-created_date', limit = 10) => 
    apiRequest(`/invoices?sort=${sort}&limit=${limit}`),
  create: (data: any) => 
    apiRequest('/invoices', { method: 'POST', body: JSON.stringify(data) }),
};

// Product API
export const ProductAPI = {
  list: () => apiRequest('/products'),
};

// Customer API
export const CustomerAPI = {
  list: () => apiRequest('/customers'),
};