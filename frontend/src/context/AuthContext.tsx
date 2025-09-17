import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { authService } from '../services/api';

// Types
export interface User {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  role: 'site_coordinator' | 'principal_investigator' | 'cro_director' | 'admin';
  roleDisplay: string;
  organization: string;
  site?: string;
  permissions: string[];
  preferences: {
    theme: 'light' | 'dark';
    notifications: {
      email: boolean;
      push: boolean;
      sms: boolean;
    };
    dashboard: {
      defaultView: 'patients' | 'protocols' | 'analytics';
    };
  };
  isActive: boolean;
  lastLogin?: string;
  createdAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// Actions
type AuthAction =
  | { type: 'AUTH_START' }
  | { type: 'AUTH_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'AUTH_FAILURE'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: User }
  | { type: 'CLEAR_ERROR' };

// Initial state - Start authenticated for demo
const initialState: AuthState = {
  user: {
    _id: '1',
    email: 'demo@lungscreen.ai',
    firstName: 'Demo',
    lastName: 'User',
    fullName: 'Demo User',
    role: 'site_coordinator' as const,
    roleDisplay: 'Site Coordinator',
    organization: 'Demo Hospital',
    permissions: ['view_protocols', 'view_patients'],
    preferences: {
      theme: 'light' as const,
      notifications: {
        email: true,
        push: true,
        sms: false,
      },
      dashboard: {
        defaultView: 'patients' as const,
      },
    },
    isActive: true,
    createdAt: new Date().toISOString(),
  },
  token: localStorage.getItem('token') || (() => {
    localStorage.setItem('token', 'demo-token');
    return 'demo-token';
  })(),
  isAuthenticated: true,
  isLoading: false,
  error: null,
};

// Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'AUTH_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'AUTH_SUCCESS':
      localStorage.setItem('token', action.payload.token);
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };

    case 'AUTH_FAILURE':
      localStorage.removeItem('token');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };

    case 'LOGOUT':
      localStorage.removeItem('token');
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };

    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      };

    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };

    default:
      return state;
  }
};

// Context
interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (userData: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  clearError: () => void;
  hasPermission: (permission: string) => boolean;
  hasRole: (role: string) => boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  organization: string;
  site?: string;
  phoneNumber?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider
export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Auth disabled - no network requests
  useEffect(() => {
    // No authentication initialization - app works without auth
    console.log('Authentication disabled - no network requests made');
  }, []);

  // Login function - disabled
  const login = async (email: string, password: string): Promise<void> => {
    console.log('Login disabled - no network requests made');
    throw new Error('Authentication disabled - app works without login');
  };

  // Register function - disabled
  const register = async (userData: RegisterData): Promise<void> => {
    console.log('Registration disabled - no network requests made');
    throw new Error('Authentication disabled - app works without registration');
  };

  // Logout function
  const logout = (): void => {
    dispatch({ type: 'LOGOUT' });
  };

  // Update profile function - disabled
  const updateProfile = async (data: Partial<User>): Promise<void> => {
    console.log('Profile update disabled - no network requests made');
    throw new Error('Authentication disabled - app works without profile updates');
  };

  // Change password function - disabled
  const changePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
    console.log('Password change disabled - no network requests made');
    throw new Error('Authentication disabled - app works without password changes');
  };

  // Clear error function
  const clearError = (): void => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  // Permission helper
  const hasPermission = (permission: string): boolean => {
    if (!state.user) return false;
    return state.user.permissions.includes(permission) ||
           state.user.permissions.includes('system_admin');
  };

  // Role helper
  const hasRole = (role: string): boolean => {
    if (!state.user) return false;
    return state.user.role === role || state.user.role === 'admin';
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    updateProfile,
    changePassword,
    clearError,
    hasPermission,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Hook
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};