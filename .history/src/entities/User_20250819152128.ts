// User.ts

export interface User {
  id: string;
  username: string;
  email: string;
  first_name?: string;
  last_name?: string;
  created_date?: Date;
  last_login?: Date;
  is_active?: boolean;
  role?: string;
}

// Get list of users
export const listUsers = async (sort: string = '-created_date'): Promise<User[]> => {
  try {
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

// Get single user by ID
export const getUserById = async (id: string): Promise<User> => {
  try {
    const response = await fetch(`/api/users/${id}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.statusText}`);
    }
    
    const user = await response.json();
    return {
      ...user,
      created_date: user.created_date ? new Date(user.created_date) : undefined,
      last_login: user.last_login ? new Date(user.last_login) : undefined,
    };
  } catch (error) {
    console.error(`Error fetching user ${id}:`, error);
    throw error;
  }
};

// Create a new user
export const createUser = async (userData: Omit<User, 'id' | 'created_date' | 'last_login'>): Promise<User> => {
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

// Update an existing user
export const updateUser = async (id: string, userData: Partial<User>): Promise<User> => {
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
    console.error(`Error updating user ${id}:`, error);
    throw error;
  }
};

// Delete a user
export const deleteUser = async (id: string): Promise<void> => {
  try {
    const response = await fetch(`/api/users/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error(`Failed to delete user: ${response.statusText}`);
    }
  } catch (error) {
    console.error(`Error deleting user ${id}:`, error);
    throw error;
  }
};

// Search users by query
export const searchUsers = async (query: string, sort: string = '-created_date'): Promise<User[]> => {
  try {
    const response = await fetch(`/api/users/search?q=${encodeURIComponent(query)}&sort=${sort}`);
    
    if (!response.ok) {
      throw new Error(`Failed to search users: ${response.statusText}`);
    }
    
    const users = await response.json();
    return users.map((user: any) => ({
      ...user,
      created_date: user.created_date ? new Date(user.created_date) : undefined,
      last_login: user.last_login ? new Date(user.last_login) : undefined,
    }));
  } catch (error) {
    console.error('Error searching users:', error);
    throw error;
  }
};

// Utility function to format user display name
export const getDisplayName = (user: User): string => {
  if (user.first_name && user.last_name) {
    return `${user.first_name} ${user.last_name}`;
  }
  return user.username;
};

// Utility function to check if user is an admin
export const isAdmin = (user: User): boolean => {
  return user.role === 'admin';
};

// Utility function to format date for display
export const formatUserDate = (date?: Date): string => {
  if (!date) return 'Never';
  return date.toLocaleDateString();
};