// src/entities/User.ts
export interface User {
  id: number;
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

// Mock data for development
const mockUsers: User[] = [
  {
    id: 1,
    full_name: "Admin User",
    email: "admin@example.com",
    role: "admin",
    phone: "+1234567890",
    pin: "1234",
    branch_id: "main",
    is_active: true,
    created_date: new Date(2023, 0, 15),
    last_login: new Date(),
  },
  {
    id: 2,
    full_name: "Staff Member",
    email: "staff@example.com",
    role: "user",
    phone: "+0987654321",
    pin: "5678",
    branch_id: "downtown",
    is_active: true,
    created_date: new Date(2023, 2, 10),
    last_login: new Date(Date.now() - 86400000), // 1 day ago
  },
];

// Static methods for API interaction
export namespace User {
  export const list = async (sort: string = '-created_date'): Promise<User[]> => {
    try {
      // In a real app, this would be an API call
      const response = await fetch(`/api/users?sort=${sort}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.statusText}`);
      }
      
      const users = await response.json();
      return users.map((user: any) => ({
        ...user,
        created_date: user.created_date ? new Date(user.created_date) : undefined,
        last_login: user.last_login ? new Date(user.last_login) : undefined,
      }));
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  };

  export const me = async (): Promise<User> => {
    try {
      // Get current user
      const response = await fetch('/api/users/me');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch current user: ${response.statusText}`);
      }
      
      const user = await response.json();
      return {
        ...user,
        created_date: user.created_date ? new Date(user.created_date) : undefined,
        last_login: user.last_login ? new Date(user.last_login) : undefined,
      };
    } catch (error) {
      console.error('Error fetching current user:', error);
      throw error;
    }
  };

  export const update = async (id: number, userData: Partial<User>): Promise<User> => {
    try {
      const response = await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to update user: ${response.statusText}`);
      }
      
      const updatedUser = await response.json();
      return {
        ...updatedUser,
        created_date: updatedUser.created_date ? new Date(updatedUser.created_date) : undefined,
        last_login: updatedUser.last_login ? new Date(updatedUser.last_login) : undefined,
      };
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  };

  export const create = async (userData: Omit<User, 'id'>): Promise<User> => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to create user: ${response.statusText}`);
      }
      
      const newUser = await response.json();
      return {
        ...newUser,
        created_date: newUser.created_date ? new Date(newUser.created_date) : undefined,
        last_login: newUser.last_login ? new Date(newUser.last_login) : undefined,
      };
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  };

  export const invite = async (email: string, role: 'admin' | 'user'): Promise<void> => {
    try {
      const response = await fetch('/api/users/invite', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, role }),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to invite user: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error inviting user:', error);
      throw error;
    }
  };

  export const deactivate = async (id: number): Promise<void> => {
    try {
      const response = await fetch(`/api/users/${id}/deactivate`, {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error(`Failed to deactivate user: ${response.statusText}`);
      }
    } catch (error) {
      console.error('Error deactivating user:', error);
      throw error;
    }
  };
}

export default User;