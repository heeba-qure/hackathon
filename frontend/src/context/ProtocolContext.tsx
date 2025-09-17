import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { protocolService } from '../services/api';

// Types
export interface Protocol {
  _id: string;
  title: string;
  protocolNumber: string;
  sponsor: string;
  phase: string;
  indication: string;
  targetEnrollment: number;
  studyType: string;
  design: string;
  primaryEndpoint: string;
  processingStatus: 'uploaded' | 'processing' | 'processed' | 'reviewed' | 'active' | 'paused' | 'completed' | 'cancelled';
  totalEnrollment: number;
  enrollmentPercentage: number;
  activeSitesCount: number;
  inclusionCriteria: Criterion[];
  exclusionCriteria: Criterion[];
  aiExtraction?: {
    model: string;
    version: string;
    confidence: number;
    extractedAt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Criterion {
  id: string;
  type: 'inclusion' | 'exclusion';
  category: 'demographics' | 'medical_history' | 'laboratory' | 'imaging' | 'medications' | 'other';
  text: string;
  structured?: {
    field: string;
    operator: string;
    value: any;
    unit?: string;
  };
  priority: 'high' | 'medium' | 'low';
  aiConfidence: number;
  reviewed: boolean;
  reviewedBy?: string;
  reviewedAt?: string;
  notes?: string;
}

interface ProtocolState {
  protocols: Protocol[];
  selectedProtocol: Protocol | null;
  isLoading: boolean;
  error: string | null;
  uploadProgress: number;
}

type ProtocolAction =
  | { type: 'FETCH_PROTOCOLS_START' }
  | { type: 'FETCH_PROTOCOLS_SUCCESS'; payload: Protocol[] }
  | { type: 'FETCH_PROTOCOLS_FAILURE'; payload: string }
  | { type: 'SELECT_PROTOCOL'; payload: Protocol }
  | { type: 'UPLOAD_PROTOCOL_START' }
  | { type: 'UPLOAD_PROTOCOL_PROGRESS'; payload: number }
  | { type: 'UPLOAD_PROTOCOL_SUCCESS'; payload: Protocol }
  | { type: 'UPLOAD_PROTOCOL_FAILURE'; payload: string }
  | { type: 'UPDATE_PROTOCOL'; payload: Protocol }
  | { type: 'CLEAR_ERROR' };

// Initial state
const initialState: ProtocolState = {
  protocols: [],
  selectedProtocol: null,
  isLoading: false,
  error: null,
  uploadProgress: 0,
};

// Reducer
const protocolReducer = (state: ProtocolState, action: ProtocolAction): ProtocolState => {
  switch (action.type) {
    case 'FETCH_PROTOCOLS_START':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'FETCH_PROTOCOLS_SUCCESS':
      return {
        ...state,
        protocols: action.payload,
        isLoading: false,
        error: null,
      };

    case 'FETCH_PROTOCOLS_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'SELECT_PROTOCOL':
      return {
        ...state,
        selectedProtocol: action.payload,
      };

    case 'UPLOAD_PROTOCOL_START':
      return {
        ...state,
        isLoading: true,
        uploadProgress: 0,
        error: null,
      };

    case 'UPLOAD_PROTOCOL_PROGRESS':
      return {
        ...state,
        uploadProgress: action.payload,
      };

    case 'UPLOAD_PROTOCOL_SUCCESS':
      return {
        ...state,
        protocols: [action.payload, ...state.protocols],
        isLoading: false,
        uploadProgress: 100,
        error: null,
      };

    case 'UPLOAD_PROTOCOL_FAILURE':
      return {
        ...state,
        isLoading: false,
        uploadProgress: 0,
        error: action.payload,
      };

    case 'UPDATE_PROTOCOL':
      return {
        ...state,
        protocols: state.protocols.map(p =>
          p._id === action.payload._id ? action.payload : p
        ),
        selectedProtocol: state.selectedProtocol?._id === action.payload._id
          ? action.payload
          : state.selectedProtocol,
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
interface ProtocolContextType extends ProtocolState {
  fetchProtocols: () => Promise<void>;
  uploadProtocol: (file: File) => Promise<void>;
  selectProtocol: (protocol: Protocol) => void;
  updateProtocol: (protocol: Protocol) => void;
  clearError: () => void;
}

const ProtocolContext = createContext<ProtocolContextType | undefined>(undefined);

// Mock data
const mockProtocols: Protocol[] = [
  {
    _id: '1',
    title: 'Phase II Study of Targeted Therapy in NSCLC',
    protocolNumber: 'LC-2025-001',
    sponsor: 'Academic Medical Center',
    phase: 'II',
    indication: 'Non-Small Cell Lung Cancer',
    targetEnrollment: 120,
    studyType: 'interventional',
    design: 'randomized',
    primaryEndpoint: 'Overall Response Rate',
    processingStatus: 'active',
    totalEnrollment: 45,
    enrollmentPercentage: 38,
    activeSitesCount: 3,
    inclusionCriteria: [
      {
        id: 'inc_001',
        type: 'inclusion',
        category: 'demographics',
        text: 'Age ≥ 18 years',
        structured: { field: 'age', operator: 'greater_equal', value: 18, unit: 'years' },
        priority: 'high',
        aiConfidence: 0.95,
        reviewed: true,
      }
    ],
    exclusionCriteria: [
      {
        id: 'exc_001',
        type: 'exclusion',
        category: 'medical_history',
        text: 'Pregnant or breastfeeding women',
        priority: 'high',
        aiConfidence: 0.98,
        reviewed: true,
      }
    ],
    aiExtraction: {
      model: 'GPT-4-Medical',
      version: '1.0',
      confidence: 0.94,
      extractedAt: new Date().toISOString()
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

// Provider
export const ProtocolProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(protocolReducer, initialState);

  // Fetch protocols
  const fetchProtocols = async (): Promise<void> => {
    dispatch({ type: 'FETCH_PROTOCOLS_START' });
    try {
      const response = await protocolService.getProtocols();
      dispatch({ type: 'FETCH_PROTOCOLS_SUCCESS', payload: response.data });
    } catch (error: any) {
      console.error('Failed to fetch protocols:', error);
      // Fallback to mock data if API fails
      dispatch({ type: 'FETCH_PROTOCOLS_SUCCESS', payload: mockProtocols });
    }
  };

  // Upload protocol
  const uploadProtocol = async (file: File): Promise<void> => {
    console.log('ProtocolContext: uploadProtocol called with file:', file.name);
    dispatch({ type: 'UPLOAD_PROTOCOL_START' });

    try {
      console.log('ProtocolContext: Starting real API upload');
      
      // Simulate upload progress
      for (let progress = 0; progress <= 50; progress += 10) {
        dispatch({ type: 'UPLOAD_PROTOCOL_PROGRESS', payload: progress });
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      // Make actual API call
      const response = await protocolService.uploadProtocol(file);
      console.log('ProtocolContext: Upload response:', response);

      // Update progress to 90%
      dispatch({ type: 'UPLOAD_PROTOCOL_PROGRESS', payload: 90 });

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 500));

      // Complete upload
      dispatch({ type: 'UPLOAD_PROTOCOL_SUCCESS', payload: response.data });
      dispatch({ type: 'UPLOAD_PROTOCOL_PROGRESS', payload: 100 });

    } catch (error: any) {
      console.error('ProtocolContext: Upload failed:', error);
      dispatch({ type: 'UPLOAD_PROTOCOL_FAILURE', payload: error.message });
    }
  };

  // Select protocol
  const selectProtocol = (protocol: Protocol): void => {
    dispatch({ type: 'SELECT_PROTOCOL', payload: protocol });
  };

  // Update protocol
  const updateProtocol = (protocol: Protocol): void => {
    dispatch({ type: 'UPDATE_PROTOCOL', payload: protocol });
  };

  // Clear error
  const clearError = (): void => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: ProtocolContextType = {
    ...state,
    fetchProtocols,
    uploadProtocol,
    selectProtocol,
    updateProtocol,
    clearError,
  };

  return <ProtocolContext.Provider value={value}>{children}</ProtocolContext.Provider>;
};

// Hook
export const useProtocol = (): ProtocolContextType => {
  const context = useContext(ProtocolContext);
  if (context === undefined) {
    throw new Error('useProtocol must be used within a ProtocolProvider');
  }
  return context;
};