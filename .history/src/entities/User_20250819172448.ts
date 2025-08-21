// Frontend-only User interface
export interface User {
  id?: number;
  uuid: string;
  full_name: string;
  email: string;
  role: 'admin' | 'user';
  phone?: string;
  pin?: string;
  branch_id?: string;
  is_active: boolean;
  created_date?: Date;
  last_login?: Date;
}

// API client functions for frontend
export const UserAPI = {
  // Get all users
  list: async (sort: string = '-created_date'): Promise<User[]> => {
    const response = await fetch(`http://localhost:3001/api/users?sort=${sort}`);
    if (!response.ok) {
      throw new Error('Failed to fetch users');
    }
    return response.json();
  },

  // Get current user
  me: async (): Promise<User> => {
    const response = await fetch('http://localhost:3001/api/users/me');
    if (!response.ok) {
      throw new Error('Failed to fetch current user');
    }
    return response.json();
  },

  // Get user by ID
  get: async (id: number): Promise<User> => {
    const response = await fetch(`http://localhost:3001/api/users/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }
    return response.json();
  },

  // Create user
  create: async (userData: Partial<User>): Promise<User> => {
    const response = await fetch('http://localhost:3001/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error('Failed to create user');
    }
    return response.json();
  },

  // Update user
  update: async (id: number, userData: Partial<User>): Promise<User> => {
    const response = await fetch(`http://localhost:3001/api/users/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    if (!response.ok) {
      throw new Error('Failed to update user');
    }
    return response.json();
  },

  // Delete user
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`http://localhost:3001/api/users/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete user');
    }
  },

  // Invite user
  invite: async (email: string, role: 'admin' | 'user' = 'user'): Promise<void> => {
    const response = await fetch('http://localhost:3001/api/users/invite', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, role }),
    });
    if (!response.ok) {
      throw new Error('Failed to invite user');
    }
  }
};