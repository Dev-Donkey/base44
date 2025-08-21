{
  "name": "Invoice",
  "type": "object",
  "properties": {
    "invoice_number": {
      "type": "string",
      "description": "Invoice number"
    },
    "customer_id": {
      "type": "string",
      "description": "Customer ID"
    },
    "customer_name": {
      "type": "string",
      "description": "Customer name for quick access"
    },
    "branch_id": {
      "type": "string",
      "description": "Branch ID where invoice was created"
    },
    "waiter_id": {
      "type": "string",
      "description": "Waiter who created the invoice"
    },
    "waiter_name": {
      "type": "string",
      "description": "Waiter name for quick access"
    },
    "items": {
      "type": "array",
      "description": "Invoice line items",
      "items": {
        "type": "object",
        "properties": {
          "product_id": {
            "type": "string"
          },
          "product_name": {
            "type": "string"
          },
          "sku": {
            "type": "string"
          },
          "quantity": {
            "type": "number"
          },
          "unit_price": {
            "type": "number"
          },
          "total": {
            "type": "number"
          },
          "notes": {
            "type": "string"
          }
        }
      }
    },
    "subtotal": {
      "type": "number",
      "description": "Subtotal before tax"
    },
    "tax_amount": {
      "type": "number",
      "description": "Tax amount"
    },
    "discount_amount": {
      "type": "number",
      "default": 0,
      "description": "Discount amount"
    },
    "total_amount": {
      "type": "number",
      "description": "Final total amount"
    },
    "payment_method": {
      "type": "string",
      "enum": [
        "cash",
        "card",
        "mobile",
        "credit"
      ],
      "default": "cash",
      "description": "Payment method"
    },
    "payment_status": {
      "type": "string",
      "enum": [
        "pending",
        "paid",
        "partial",
        "refunded"
      ],
      "default": "pending",
      "description": "Payment status"
    },
    "status": {
      "type": "string",
      "enum": [
        "draft",
        "sent",
        "paid",
        "cancelled"
      ],
      "default": "draft",
      "description": "Invoice status"
    },
    "invoice_date": {
      "type": "string",
      "format": "date",
      "description": "Invoice date"
    },
    "due_date": {
      "type": "string",
      "format": "date",
      "description": "Due date"
    },
    "notes": {
      "type": "string",
      "description": "Invoice notes"
    }
  },
  "required": [
    "invoice_number",
    "total_amount"
  ]
}