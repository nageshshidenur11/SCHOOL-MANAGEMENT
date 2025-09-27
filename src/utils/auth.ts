// Authentication and role management utilities

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'host' | 'user';
  phone?: string;
  createdAt: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  phone: string;
}

// Storage keys
const AUTH_KEYS = {
  CURRENT_USER: 'school_current_user',
  USERS: 'school_users'
};

// Get all registered users
export const getUsers = (): User[] => {
  try {
    const users = localStorage.getItem(AUTH_KEYS.USERS);
    return users ? JSON.parse(users) : [];
  } catch (error) {
    console.error('Error reading users:', error);
    return [];
  }
};

// Save users to storage
export const saveUsers = (users: User[]): void => {
  try {
    localStorage.setItem(AUTH_KEYS.USERS, JSON.stringify(users));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

// Get current user
export const getCurrentUser = (): User | null => {
  try {
    const user = localStorage.getItem(AUTH_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  } catch (error) {
    console.error('Error reading current user:', error);
    return null;
  }
};

// Save current user
export const saveCurrentUser = (user: User | null): void => {
  try {
    if (user) {
      localStorage.setItem(AUTH_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_KEYS.CURRENT_USER);
    }
  } catch (error) {
    console.error('Error saving current user:', error);
  }
};

// Initialize default host user
export const initializeDefaultUsers = (): void => {
  const users = getUsers();
  
  // Create default host user if no users exist
  if (users.length === 0) {
    const hostUser: User = {
      id: 'host-1',
      email: 'admin@mdrs.edu',
      name: 'School Administrator',
      role: 'host',
      phone: '+91 9876543200',
      createdAt: new Date().toISOString()
    };
    
    saveUsers([hostUser]);
  }
};

// Login function
export const login = (credentials: LoginCredentials): { success: boolean; user?: User; error?: string } => {
  const users = getUsers();
  
  // Check for default host credentials
  if (credentials.email === 'admin@mdrs.edu' && credentials.password === 'admin123') {
    const hostUser = users.find(u => u.email === 'admin@mdrs.edu') || {
      id: 'host-1',
      email: 'admin@mdrs.edu',
      name: 'School Administrator',
      role: 'host' as const,
      phone: '+91 9876543200',
      createdAt: new Date().toISOString()
    };
    
    saveCurrentUser(hostUser);
    return { success: true, user: hostUser };
  }
  
  // Check registered users (for demo, any user with password 'user123')
  const user = users.find(u => u.email === credentials.email);
  if (user && credentials.password === 'user123') {
    saveCurrentUser(user);
    return { success: true, user };
  }
  
  return { success: false, error: 'Invalid credentials' };
};

// Register function
export const register = (data: RegisterData): { success: boolean; user?: User; error?: string } => {
  const users = getUsers();
  
  // Check if user already exists
  if (users.find(u => u.email === data.email)) {
    return { success: false, error: 'User already exists' };
  }
  
  const newUser: User = {
    id: Date.now().toString(),
    email: data.email,
    name: data.name,
    role: 'user',
    phone: data.phone,
    createdAt: new Date().toISOString()
  };
  
  const updatedUsers = [...users, newUser];
  saveUsers(updatedUsers);
  saveCurrentUser(newUser);
  
  return { success: true, user: newUser };
};

// Logout function
export const logout = (): void => {
  saveCurrentUser(null);
};

// Check if user is host
export const isHost = (user: User | null): boolean => {
  return user?.role === 'host';
};

// Check if user is authenticated
export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};