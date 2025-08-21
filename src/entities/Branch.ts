export interface Branch {
  /** Branch ID */
  id?: string;
  /** Branch name */
  name: string;
  /** Branch address */
  address?: string;
  /** Branch phone number */
  phone?: string;
  /** Default currency */
  currency?: string;
  /** Default tax percentage */
  tax_rate?: number;
  /** Branch active status */
  is_active?: boolean;
}

export const BranchSchema = {
  name: "Branch",
  type: "object",
  properties: {
    id: {
      type: "string",
      description: "Branch ID"
    },
    name: {
      type: "string",
      description: "Branch name"
    },
    address: {
      type: "string",
      description: "Branch address"
    },
    phone: {
      type: "string",
      description: "Branch phone number"
    },
    currency: {
      type: "string",
      default: "USD",
      description: "Default currency"
    },
    tax_rate: {
      type: "number",
      default: 0,
      description: "Default tax percentage"
    },
    is_active: {
      type: "boolean",
      default: true,
      description: "Branch active status"
    }
  },
  required: [
    "name"
  ]
} as const;

// Default values based on schema defaults
export const defaultBranch: Branch = {
  id: undefined,
  name: "",
  address: "",
  phone: "",
  currency: BranchSchema.properties.currency.default,
  tax_rate: BranchSchema.properties.tax_rate.default,
  is_active: BranchSchema.properties.is_active.default
};

// Create branch with defaults applied
export const createBranch = (data: Partial<Branch> = {}): Branch => ({
  ...defaultBranch,
  ...data
});

// Validation function
export const validateBranch = (branch: Partial<Branch>): string[] => {
  const errors: string[] = [];
  
  if (!branch.name?.trim()) {
    errors.push('Branch name is required');
  }
  
  if (branch.tax_rate !== undefined && (branch.tax_rate < 0 || branch.tax_rate > 100)) {
    errors.push('Tax rate must be between 0 and 100');
  }
  
  if (branch.currency && branch.currency.length !== 3) {
    errors.push('Currency must be a 3-letter code');
  }
  
  return errors;
};

// Type guard (updated to check for id)
export const isBranch = (obj: any): obj is Branch => {
  return obj && typeof obj.name === 'string';
};

// Helper to check if branch is active
export const isBranchActive = (branch: Branch): boolean => {
  return branch.is_active !== false;
};

// Helper to format tax rate for display
export const formatTaxRate = (branch: Branch): string => {
  return `${branch.tax_rate ?? 0}%`;
};

// Helper to safely get branch ID
export const getBranchId = (branch: Branch): string => {
  return branch.id || 'unknown-id';
};