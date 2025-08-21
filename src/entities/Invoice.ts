export interface InvoiceItem {
  product_id: string;
  product_name: string;
  sku?: string;
  quantity: number;
  unit_price: number;
  total: number;
  notes?: string;
}

export interface Invoice {
  /** Invoice number */
  invoice_number: string;
  /** Customer ID */
  customer_id?: string;
  /** Customer name for quick access */
  customer_name?: string;
  /** Branch ID where invoice was created */
  branch_id?: string;
  /** Waiter who created the invoice */
  waiter_id?: string;
  /** Waiter name for quick access */
  waiter_name?: string;
  /** Invoice line items */
  items: InvoiceItem[];
  /** Subtotal before tax */
  subtotal?: number;
  /** Tax amount */
  tax_amount?: number;
  /** Discount amount */
  discount_amount?: number;
  /** Final total amount */
  total_amount: number;
  /** Payment method */
  payment_method?: 'cash' | 'card' | 'mobile' | 'credit';
  /** Payment status */
  payment_status?: 'pending' | 'paid' | 'partial' | 'refunded';
  /** Invoice status */
  status?: 'draft' | 'sent' | 'paid' | 'cancelled';
  /** Invoice date */
  invoice_date?: string;
  /** Due date */
  due_date?: string;
  /** Invoice notes */
  notes?: string;
}

export const InvoiceSchema = {
  name: "Invoice",
  type: "object",
  properties: {
    invoice_number: {
      type: "string",
      description: "Invoice number"
    },
    customer_id: {
      type: "string",
      description: "Customer ID"
    },
    customer_name: {
      type: "string",
      description: "Customer name for quick access"
    },
    branch_id: {
      type: "string",
      description: "Branch ID where invoice was created"
    },
    waiter_id: {
      type: "string",
      description: "Waiter who created the invoice"
    },
    waiter_name: {
      type: "string",
      description: "Waiter name for quick access"
    },
    items: {
      type: "array",
      description: "Invoice line items",
      items: {
        type: "object",
        properties: {
          product_id: { type: "string" },
          product_name: { type: "string" },
          sku: { type: "string" },
          quantity: { type: "number" },
          unit_price: { type: "number" },
          total: { type: "number" },
          notes: { type: "string" }
        }
      }
    },
    subtotal: {
      type: "number",
      description: "Subtotal before tax"
    },
    tax_amount: {
      type: "number",
      description: "Tax amount"
    },
    discount_amount: {
      type: "number",
      default: 0,
      description: "Discount amount"
    },
    total_amount: {
      type: "number",
      description: "Final total amount"
    },
    payment_method: {
      type: "string",
      enum: ["cash", "card", "mobile", "credit"],
      default: "cash",
      description: "Payment method"
    },
    payment_status: {
      type: "string",
      enum: ["pending", "paid", "partial", "refunded"],
      default: "pending",
      description: "Payment status"
    },
    status: {
      type: "string",
      enum: ["draft", "sent", "paid", "cancelled"],
      default: "draft",
      description: "Invoice status"
    },
    invoice_date: {
      type: "string",
      format: "date",
      description: "Invoice date"
    },
    due_date: {
      type: "string",
      format: "date",
      description: "Due date"
    },
    notes: {
      type: "string",
      description: "Invoice notes"
    }
  },
  required: [
    "invoice_number",
    "total_amount"
  ]
} as const;

// Default values
export const defaultInvoice: Invoice = {
  invoice_number: "",
  customer_id: "",
  customer_name: "",
  branch_id: "",
  waiter_id: "",
  waiter_name: "",
  items: [],
  subtotal: 0,
  tax_amount: 0,
  discount_amount: 0,
  total_amount: 0,
  payment_method: InvoiceSchema.properties.payment_method.default as Invoice['payment_method'],
  payment_status: InvoiceSchema.properties.payment_status.default as Invoice['payment_status'],
  status: InvoiceSchema.properties.status.default as Invoice['status'],
  invoice_date: new Date().toISOString().split('T')[0],
  due_date: undefined,
  notes: ""
};

export const defaultInvoiceItem: InvoiceItem = {
  product_id: "",
  product_name: "",
  sku: "",
  quantity: 1,
  unit_price: 0,
  total: 0,
  notes: ""
};

// Create invoice with defaults applied
export const createInvoice = (data: Partial<Invoice> = {}): Invoice => ({
  ...defaultInvoice,
  ...data
});

// Create invoice item with defaults
export const createInvoiceItem = (data: Partial<InvoiceItem> = {}): InvoiceItem => ({
  ...defaultInvoiceItem,
  ...data
});

// Type guards
export const isPaymentMethod = (method: unknown): method is Invoice['payment_method'] => {
  return typeof method === 'string' && ['cash', 'card', 'mobile', 'credit'].includes(method);
};

export const isPaymentStatus = (status: unknown): status is Invoice['payment_status'] => {
  return typeof status === 'string' && ['pending', 'paid', 'partial', 'refunded'].includes(status);
};

export const isInvoiceStatus = (status: unknown): status is Invoice['status'] => {
  return typeof status === 'string' && ['draft', 'sent', 'paid', 'cancelled'].includes(status);
};

export const isInvoiceItem = (obj: unknown): obj is InvoiceItem => {
  if (!obj || typeof obj !== 'object') return false;
  const item = obj as Record<string, unknown>;
  return (
    typeof item.product_id === 'string' &&
    typeof item.product_name === 'string' &&
    typeof item.quantity === 'number' &&
    typeof item.unit_price === 'number' &&
    typeof item.total === 'number'
  );
};

export const isInvoice = (obj: unknown): obj is Invoice => {
  if (!obj || typeof obj !== 'object') return false;
  const invoice = obj as Record<string, unknown>;
  return (
    typeof invoice.invoice_number === 'string' &&
    typeof invoice.total_amount === 'number' &&
    Array.isArray(invoice.items) &&
    invoice.items.every(isInvoiceItem)
  );
};

// Validation function
export const validateInvoice = (invoice: Partial<Invoice>): string[] => {
  const errors: string[] = [];
  
  if (!invoice.invoice_number?.trim()) {
    errors.push('Invoice number is required');
  }
  
  if (invoice.total_amount === undefined || invoice.total_amount === null) {
    errors.push('Total amount is required');
  } else if (invoice.total_amount < 0) {
    errors.push('Total amount cannot be negative');
  }
  
  if (invoice.payment_method && !isPaymentMethod(invoice.payment_method)) {
    errors.push('Invalid payment method');
  }
  
  if (invoice.payment_status && !isPaymentStatus(invoice.payment_status)) {
    errors.push('Invalid payment status');
  }
  
  if (invoice.status && !isInvoiceStatus(invoice.status)) {
    errors.push('Invalid invoice status');
  }
  
  if (invoice.items) {
    invoice.items.forEach((item, index) => {
      if (item.quantity <= 0) {
        errors.push(`Item ${index + 1}: Quantity must be greater than 0`);
      }
      if (item.unit_price < 0) {
        errors.push(`Item ${index + 1}: Unit price cannot be negative`);
      }
      if (item.total !== item.quantity * item.unit_price) {
        errors.push(`Item ${index + 1}: Total calculation mismatch`);
      }
    });
  }
  
  return errors;
};

// Utility functions
export const calculateInvoiceTotals = (items: InvoiceItem[], taxRate: number = 0, discount: number = 0): { subtotal: number; tax_amount: number; discount_amount: number; total_amount: number } => {
  const subtotal = items.reduce((sum, item) => sum + item.total, 0);
  const tax_amount = subtotal * (taxRate / 100);
  const discount_amount = discount;
  const total_amount = subtotal + tax_amount - discount_amount;
  
  return { subtotal, tax_amount, discount_amount, total_amount };
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const getInvoiceStatusLabel = (status?: Invoice['status']): string => {
  const labels: Record<NonNullable<Invoice['status']>, string> = {
    draft: 'Draft',
    sent: 'Sent',
    paid: 'Paid',
    cancelled: 'Cancelled'
  };
  return status ? labels[status] : 'Unknown';
};

export const getPaymentMethodLabel = (method?: Invoice['payment_method']): string => {
  const labels: Record<NonNullable<Invoice['payment_method']>, string> = {
    cash: 'Cash',
    card: 'Card',
    mobile: 'Mobile',
    credit: 'Credit'
  };
  return method ? labels[method] : 'Unknown';
};