export interface Customer {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  notes?: string;
  total_orders?: number;
  total_spent?: number;
  last_order_date?: string;
}

export const CustomerSchema = {
  name: "Customer",
  type: "object",
  properties: {
    name: { type: "string", description: "Customer name" },
    email: { type: "string", format: "email", description: "Customer email" },
    phone: { type: "string", description: "Customer phone" },
    address: { type: "string", description: "Customer address" },
    notes: { type: "string", description: "Customer notes" },
    total_orders: { type: "number", default: 0, description: "Total number of orders" },
    total_spent: { type: "number", default: 0, description: "Total amount spent" },
    last_order_date: { type: "string", format: "date", description: "Date of last order" }
  },
  required: ["name"]
} as const;