// src/services/userAPI.ts
import type { User } from "@/entities/User";

export const UserAPI = {
  me: async (): Promise<any> => {
    // Implement your actual API call
    const response = await fetch('/api/users/me');
    return response.json();
  }
};

// Similarly create invoiceAPI.ts, productAPI.ts, customerAPI.ts