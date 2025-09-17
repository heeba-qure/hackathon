// Types for API responses
interface ApiResponse<T> {
  data: T;
}

interface AuthResponse {
  token: string;
  user: {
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
  };
}

interface ProfileResponse {
  user: {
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
  };
}

// Base API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Helper function to make API requests
const apiRequest = async <T>(endpoint: string, options: RequestInit = {}): Promise<T> => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, defaultOptions);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Protocol API service
export const protocolService = {
  // Get all protocols
  getProtocols: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    sponsor?: string;
    phase?: string;
    search?: string;
  }): Promise<ApiResponse<any[]>> => {
    const queryParams = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.append(key, value.toString());
        }
      });
    }
    
    const endpoint = queryParams.toString() ? `/protocols?${queryParams}` : '/protocols';
    return apiRequest<ApiResponse<any[]>>(endpoint);
  },

  // Get single protocol
  getProtocol: async (id: string): Promise<ApiResponse<any>> => {
    return apiRequest<ApiResponse<any>>(`/protocols/${id}`);
  },

  // Upload protocol
  uploadProtocol: async (file: File): Promise<ApiResponse<any>> => {
    const formData = new FormData();
    formData.append('protocol', file);

    return apiRequest<ApiResponse<any>>('/protocols/upload', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    });
  },

  // Update protocol criteria
  updateProtocolCriteria: async (id: string, criteria: {
    inclusionCriteria?: any[];
    exclusionCriteria?: any[];
  }): Promise<ApiResponse<any>> => {
    return apiRequest<ApiResponse<any>>(`/protocols/${id}/criteria`, {
      method: 'PUT',
      body: JSON.stringify(criteria),
    });
  },
};

// Completely disabled API service - no network requests
export const authService = {
  login: async (credentials: { email: string; password: string }): Promise<ApiResponse<AuthResponse>> => {
    console.log('API DISABLED - No network requests will be made');
    throw new Error('Authentication disabled - app works without login');
  },

  register: async (userData: any): Promise<ApiResponse<AuthResponse>> => {
    throw new Error('Registration disabled - app works without authentication');
  },

  getProfile: async (): Promise<ApiResponse<ProfileResponse>> => {
    throw new Error('Profile API disabled - app works without authentication');
  },

  updateProfile: async (data: any): Promise<ApiResponse<ProfileResponse>> => {
    throw new Error('Profile update disabled - app works without authentication');
  },

  changePassword: async (data: { currentPassword: string; newPassword: string }): Promise<{ success: boolean }> => {
    throw new Error('Password change disabled - app works without authentication');
  }
};

// Generic API service for making requests
export const api = {
  get: async <T>(endpoint: string): Promise<T> => {
    return apiRequest<T>(endpoint);
  },
  
  post: async <T>(endpoint: string, data?: any): Promise<T> => {
    return apiRequest<T>(endpoint, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  },
  
  put: async <T>(endpoint: string, data?: any): Promise<T> => {
    return apiRequest<T>(endpoint, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  },
  
  delete: async <T>(endpoint: string): Promise<T> => {
    return apiRequest<T>(endpoint, {
      method: 'DELETE',
    });
  }
};