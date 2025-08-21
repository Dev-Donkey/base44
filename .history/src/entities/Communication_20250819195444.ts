export interface Communication {
  /** Related customer ID */
  customer_id: string;
  /** Communication type */
  type: 'call' | 'email' | 'sms' | 'meeting' | 'note';
  /** Communication subject */
  subject?: string;
  /** Communication content */
  content: string;
  /** Communication direction */
  direction?: 'inbound' | 'outbound';
  /** User who logged the communication */
  user_id?: string;
  /** Date of communication */
  communication_date?: string;
}

export const CommunicationSchema = {
  name: "Communication",
  type: "object",
  properties: {
    customer_id: {
      type: "string",
      description: "Related customer ID"
    },
    type: {
      type: "string",
      enum: ["call", "email", "sms", "meeting", "note"],
      description: "Communication type"
    },
    subject: {
      type: "string",
      description: "Communication subject"
    },
    content: {
      type: "string",
      description: "Communication content"
    },
    direction: {
      type: "string",
      enum: ["inbound", "outbound"],
      description: "Communication direction"
    },
    user_id: {
      type: "string",
      description: "User who logged the communication"
    },
    communication_date: {
      type: "string",
      format: "date-time",
      description: "Date of communication"
    }
  },
  required: [
    "customer_id",
    "type",
    "content"
  ]
} as const;

// Default values
export const defaultCommunication: Communication = {
  customer_id: "",
  type: "note",
  subject: "",
  content: "",
  direction: "outbound",
  user_id: "",
  communication_date: new Date().toISOString()
};

// Create communication with defaults applied
export const createCommunication = (data: Partial<Communication> = {}): Communication => ({
  ...defaultCommunication,
  ...data
});

// Type guards for enum values (fixed)
export const isCommunicationType = (type: unknown): type is Communication['type'] => {
  return typeof type === 'string' && ['call', 'email', 'sms', 'meeting', 'note'].includes(type);
};

export const isCommunicationDirection = (direction: unknown): direction is Communication['direction'] => {
  return typeof direction === 'string' && ['inbound', 'outbound'].includes(direction);
};

// Validation function (fixed)
export const validateCommunication = (communication: Partial<Communication>): string[] => {
  const errors: string[] = [];
  
  if (!communication.customer_id?.trim()) {
    errors.push('Customer ID is required');
  }
  
  if (!communication.type) {
    errors.push('Communication type is required');
  } else if (!isCommunicationType(communication.type)) {
    errors.push('Invalid communication type');
  }
  
  if (!communication.content?.trim()) {
    errors.push('Content is required');
  }
  
  if (communication.direction && !isCommunicationDirection(communication.direction)) {
    errors.push('Invalid communication direction');
  }
  
  if (communication.communication_date && isNaN(Date.parse(communication.communication_date))) {
    errors.push('Invalid communication date format');
  }
  
  return errors;
};

// Type guard (fixed - properly checks required fields)
export const isCommunication = (obj: unknown): obj is Communication => {
  if (!obj || typeof obj !== 'object') return false;
  
  const communication = obj as Record<string, unknown>;
  
  return (
    typeof communication.customer_id === 'string' &&
    typeof communication.type === 'string' &&
    isCommunicationType(communication.type) &&
    typeof communication.content === 'string'
  );
};

// Helper to format communication date (fixed - handles optional date)
export const formatCommunicationDate = (communication: Communication): string => {
  if (!communication.communication_date) return 'No date';
  
  try {
    const date = new Date(communication.communication_date);
    return date.toLocaleString();
  } catch {
    return 'Invalid date';
  }
};

// Helper to get communication type icon/emoji (fixed - handles undefined)
export const getCommunicationTypeIcon = (type: Communication['type']): string => {
  const icons: Record<Communication['type'], string> = {
    call: '📞',
    email: '📧',
    sms: '💬',
    meeting: '👥',
    note: '📝'
  };
  return icons[type];
};

// Helper to get communication direction label (fixed - handles undefined)
export const getCommunicationDirectionLabel = (direction?: Communication['direction']): string => {
  return direction === 'inbound' ? 'Incoming' : 'Outgoing';
};

// Safe access to optional properties with defaults
export const getCommunicationSubject = (communication: Communication): string => {
  return communication.subject || 'No subject';
};

export const getCommunicationUserId = (communication: Communication): string => {
  return communication.user_id || 'Unknown user';
};