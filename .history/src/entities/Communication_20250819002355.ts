{
  "name": "Communication",
  "type": "object",
  "properties": {
    "customer_id": {
      "type": "string",
      "description": "Related customer ID"
    },
    "type": {
      "type": "string",
      "enum": [
        "call",
        "email",
        "sms",
        "meeting",
        "note"
      ],
      "description": "Communication type"
    },
    "subject": {
      "type": "string",
      "description": "Communication subject"
    },
    "content": {
      "type": "string",
      "description": "Communication content"
    },
    "direction": {
      "type": "string",
      "enum": [
        "inbound",
        "outbound"
      ],
      "description": "Communication direction"
    },
    "user_id": {
      "type": "string",
      "description": "User who logged the communication"
    },
    "communication_date": {
      "type": "string",
      "format": "date-time",
      "description": "Date of communication"
    }
  },
  "required": [
    "customer_id",
    "type",
    "content"
  ]
}