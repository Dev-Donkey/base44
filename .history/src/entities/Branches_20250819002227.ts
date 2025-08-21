{
  "name": "Branch",
  "type": "object",
  "properties": {
    "name": {
      "type": "string",
      "description": "Branch name"
    },
    "address": {
      "type": "string",
      "description": "Branch address"
    },
    "phone": {
      "type": "string",
      "description": "Branch phone number"
    },
    "currency": {
      "type": "string",
      "default": "USD",
      "description": "Default currency"
    },
    "tax_rate": {
      "type": "number",
      "default": 0,
      "description": "Default tax percentage"
    },
    "is_active": {
      "type": "boolean",
      "default": true,
      "description": "Branch active status"
    }
  },
  "required": [
    "name"
  ]
}