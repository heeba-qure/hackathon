import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  LinearProgress,
  Alert,
  Avatar,
  Badge,
} from '@mui/material';
import {
  Search,
  FilterList,
  PersonAdd,
  SmartToy,
  Visibility,
  CheckCircle,
  Warning,
  Error,
  Schedule,
  Psychology,
  Science,
  Download,
  PlayArrow
} from '@mui/icons-material';

// Mock patient data - Enhanced with detailed clinical data
const mockPatients = [
  // ELIGIBLE: Male, Age 28, TB + Nodule, HR 58
  {
    id: '1',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_001',
    fullName: 'ANON ELIGIBLE_001',
    medicalRecordNumber: 'ELG001',
    dateOfBirth: '1997-01-01',
    currentAge: 28,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/668298/pexels-photo-668298.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Persistent cough with chest discomfort',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '125/80',
      heartRate: 58,
      temperature: 98.6,
      weight: 175,
      height: 70,
      allergies: ['Pollen'],
      medications: ['Lisinopril', 'Metformin'],
      medicalHistory: ['Hypertension', 'Diabetes Type 2'],
      chiefComplaint: 'Persistent cough with chest discomfort',
      symptoms: ['Chest pain', 'Shortness of breath']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.89 },
      nodule: { presence: true, score: 0.76 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 89,
      status: 'eligible',
      screeningDate: '2025-01-27',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-27'
  },
  // NOT ELIGIBLE: Male, Age 48 (too old), TB, HR 62
  {
    id: '2',
    firstName: 'ANON',
    lastName: 'INELIGIBLE_002',
    fullName: 'ANON INELIGIBLE_002',
    medicalRecordNumber: 'INE002',
    dateOfBirth: '1977-01-01',
    currentAge: 48,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Chronic cough with weight loss',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '130/85',
      heartRate: 62,
      temperature: 98.9,
      weight: 160,
      height: 65,
      allergies: ['Dust mites'],
      medications: ['Amlodipine', 'Simvastatin'],
      medicalHistory: ['Hypertension', 'High cholesterol'],
      chiefComplaint: 'Chronic cough with weight loss',
      symptoms: ['Cough', 'Weight loss', 'Night sweats']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.82 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 45,
      status: 'ineligible',
      screeningDate: '2025-01-26',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-26'
  },
  // NOT ELIGIBLE: Female (exclusion)
  {
    id: '3',
    firstName: 'ANON',
    lastName: 'FEMALE_001',
    fullName: 'ANON FEMALE_001',
    medicalRecordNumber: 'FEM001',
    dateOfBirth: '2000-01-01',
    currentAge: 25,
    gender: 'female',
    diagnosis: {
      primary: {
        description: 'Chest imaging showed abnormality',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '115/70',
      heartRate: 95,
      temperature: 98.2,
      weight: 130,
      height: 64,
      allergies: ['Shellfish', 'Latex'],
      medications: ['Birth control', 'Ibuprofen'],
      medicalHistory: ['Migraine'],
      chiefComplaint: 'Chest imaging showed abnormality',
      symptoms: ['Mild cough', 'Fatigue']
    },
    findings: {
      nodule: { presence: true, score: 0.65 },
      cardiomegaly: { presence: true, score: 0.45 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 35,
      status: 'ineligible',
      screeningDate: '2025-01-25',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-25'
  },
  // NOT ELIGIBLE: High heart rate
  {
    id: '4',
    firstName: 'ANON',
    lastName: 'TACHYCARDIA_001',
    fullName: 'ANON TACHYCARDIA_001',
    medicalRecordNumber: 'TAC001',
    dateOfBirth: '1990-01-01',
    currentAge: 35,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Persistent cough and chest tightness',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '140/90',
      heartRate: 85,
      temperature: 99.1,
      weight: 180,
      height: 72,
      allergies: ['None known'],
      medications: ['Metoprolol', 'Lisinopril'],
      medicalHistory: ['Hypertension', 'Anxiety'],
      chiefComplaint: 'Persistent cough and chest tightness',
      symptoms: ['Cough', 'Chest pain', 'Palpitations']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.78 },
      pneumonia: { presence: true, score: 0.34 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 40,
      status: 'ineligible',
      screeningDate: '2025-01-24',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-24'
  },
  // ELIGIBLE: Male, Age 22, Nodule, HR 60
  {
    id: '5',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_003',
    fullName: 'ANON ELIGIBLE_003',
    medicalRecordNumber: 'ELG003',
    dateOfBirth: '2003-01-01',
    currentAge: 22,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Routine screening revealed lung abnormality',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '110/70',
      heartRate: 60,
      temperature: 98.4,
      weight: 155,
      height: 68,
      allergies: ['Peanuts'],
      medications: ['Albuterol'],
      medicalHistory: ['Asthma'],
      chiefComplaint: 'Routine screening revealed lung abnormality',
      symptoms: ['Occasional shortness of breath']
    },
    findings: {
      nodule: { presence: true, score: 0.88 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 88,
      status: 'eligible',
      screeningDate: '2025-01-23',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-23'
  },
  // NOT ELIGIBLE: COVID-19 (exclusion)
  {
    id: '6',
    firstName: 'ANON',
    lastName: 'COVID_001',
    fullName: 'ANON COVID_001',
    medicalRecordNumber: 'COV001',
    dateOfBirth: '1993-01-01',
    currentAge: 32,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Cough and fever',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '120/75',
      heartRate: 58,
      temperature: 99.2,
      weight: 170,
      height: 72,
      allergies: ['None known'],
      medications: ['Acetaminophen'],
      medicalHistory: [],
      chiefComplaint: 'Cough and fever',
      symptoms: ['Cough', 'Fever', 'Fatigue']
    },
    findings: {
      covid19: { presence: true, score: 0.92 },
      tuberculosis: { presence: true, score: 0.67 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 25,
      status: 'ineligible',
      screeningDate: '2025-01-22',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-22'
  },
  // INCOMPLETE: Missing EMR data
  {
    id: '7',
    firstName: 'ANON',
    lastName: 'INCOMPLETE_001',
    fullName: 'ANON INCOMPLETE_001',
    medicalRecordNumber: 'INC001',
    dateOfBirth: '1995-01-01',
    currentAge: 30,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Unknown - Missing EMR data',
        stage: 'Unknown'
      }
    },
    emrData: undefined,
    findings: {
      tuberculosis: { presence: true, score: 0.71 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 0,
      status: 'incomplete',
      screeningDate: '2025-01-21',
      missingDataCount: 8
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-21'
  },
  // ELIGIBLE: Male, Age 29, Multiple findings
  {
    id: '8',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_004',
    fullName: 'ANON ELIGIBLE_004',
    medicalRecordNumber: 'ELG004',
    dateOfBirth: '1996-05-15',
    currentAge: 29,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/713312/pexels-photo-713312.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Multiple pulmonary findings',
        stage: 'Early'
      }
    },
    emrData: {
      bloodPressure: '118/76',
      heartRate: 62,
      temperature: 98.8,
      weight: 165,
      height: 71,
      allergies: ['Penicillin'],
      medications: ['Albuterol', 'Montelukast'],
      medicalHistory: ['Asthma', 'Seasonal allergies'],
      chiefComplaint: 'Routine chest X-ray abnormality',
      symptoms: ['Mild dyspnea on exertion', 'Occasional cough']
    },
    findings: {
      nodule: { presence: true, score: 0.82 },
      tuberculosis: { presence: true, score: 0.73 },
      pneumonia: { presence: false, score: 0.15 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 85,
      status: 'eligible',
      screeningDate: '2025-01-20',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-20'
  },
  // NOT ELIGIBLE: Age too young (18)
  {
    id: '9',
    firstName: 'ANON',
    lastName: 'YOUNG_001',
    fullName: 'ANON YOUNG_001',
    medicalRecordNumber: 'YNG001',
    dateOfBirth: '2007-03-10',
    currentAge: 18,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Congenital lung anomaly follow-up',
        stage: 'Stable'
      }
    },
    emrData: {
      bloodPressure: '105/65',
      heartRate: 75,
      temperature: 98.1,
      weight: 140,
      height: 67,
      allergies: ['Environmental allergens'],
      medications: ['Inhaled corticosteroid'],
      medicalHistory: ['Congenital pulmonary malformation'],
      chiefComplaint: 'Routine follow-up for congenital condition',
      symptoms: ['No active symptoms']
    },
    findings: {
      nodule: { presence: true, score: 0.45 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 20,
      status: 'ineligible',
      screeningDate: '2025-01-19',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-19'
  },
  // ELIGIBLE: Male, Age 31, High confidence nodule
  {
    id: '10',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_005',
    fullName: 'ANON ELIGIBLE_005',
    medicalRecordNumber: 'ELG005',
    dateOfBirth: '1994-08-22',
    currentAge: 31,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Suspicious pulmonary nodule',
        stage: 'Under investigation'
      }
    },
    emrData: {
      bloodPressure: '122/78',
      heartRate: 64,
      temperature: 98.3,
      weight: 178,
      height: 73,
      allergies: ['Shellfish', 'Iodine'],
      medications: ['Multivitamin'],
      medicalHistory: ['No significant past medical history'],
      chiefComplaint: 'Incidental finding on chest CT',
      symptoms: ['Asymptomatic']
    },
    findings: {
      nodule: { presence: true, score: 0.94 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 94,
      status: 'eligible',
      screeningDate: '2025-01-18',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-18'
  },
  // NOT ELIGIBLE: Severe comorbidities
  {
    id: '11',
    firstName: 'ANON',
    lastName: 'COMORBID_001',
    fullName: 'ANON COMORBID_001',
    medicalRecordNumber: 'CMB001',
    dateOfBirth: '1980-12-05',
    currentAge: 45,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Multiple comorbidities with lung findings',
        stage: 'Complex'
      }
    },
    emrData: {
      bloodPressure: '165/95',
      heartRate: 90,
      temperature: 99.5,
      weight: 210,
      height: 70,
      allergies: ['NSAIDS', 'Contrast dye'],
      medications: ['Metformin', 'Lisinopril', 'Atorvastatin', 'Insulin', 'Aspirin'],
      medicalHistory: ['Type 2 Diabetes', 'Hypertension', 'Coronary artery disease', 'Obesity'],
      chiefComplaint: 'Chest pain with abnormal imaging',
      symptoms: ['Chest pain', 'Shortness of breath', 'Fatigue', 'Palpitations']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.68 },
      cardiomegaly: { presence: true, score: 0.87 },
      pneumonia: { presence: true, score: 0.56 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 15,
      status: 'ineligible',
      screeningDate: '2025-01-17',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-17'
  },
  // PENDING: Male, Age 26, Under review
  {
    id: '12',
    firstName: 'ANON',
    lastName: 'PENDING_001',
    fullName: 'ANON PENDING_001',
    medicalRecordNumber: 'PND001',
    dateOfBirth: '1999-02-14',
    currentAge: 26,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Equivocal chest findings',
        stage: 'Under review'
      }
    },
    emrData: {
      bloodPressure: '115/72',
      heartRate: 68,
      temperature: 98.7,
      weight: 162,
      height: 69,
      allergies: ['Latex'],
      medications: ['Loratadine'],
      medicalHistory: ['Seasonal allergies'],
      chiefComplaint: 'Follow-up for equivocal chest findings',
      symptoms: ['Intermittent cough', 'Mild chest discomfort']
    },
    findings: {
      nodule: { presence: true, score: 0.58 },
      tuberculosis: { presence: false, score: 0.32 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 65,
      status: 'pending',
      screeningDate: '2025-01-16',
      missingDataCount: 2
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-16'
  },
  // ELIGIBLE: Male, Age 33, Clear TB findings
  {
    id: '13',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_006',
    fullName: 'ANON ELIGIBLE_006',
    medicalRecordNumber: 'ELG006',
    dateOfBirth: '1992-11-30',
    currentAge: 33,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1043473/pexels-photo-1043473.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Tuberculosis screening positive',
        stage: 'Active investigation'
      }
    },
    emrData: {
      bloodPressure: '128/82',
      heartRate: 59,
      temperature: 99.0,
      weight: 174,
      height: 72,
      allergies: ['None known'],
      medications: ['Vitamin D', 'Calcium'],
      medicalHistory: ['Previous pneumonia 2 years ago'],
      chiefComplaint: 'Positive TB screening test',
      symptoms: ['Night sweats', 'Weight loss', 'Persistent cough']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.96 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 96,
      status: 'eligible',
      screeningDate: '2025-01-15',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-15'
  },

  // Additional patients with varied clinical profiles
  // ELIGIBLE: Male, Age 31, Nodule present, Good vital signs
  {
    id: '14',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_014',
    fullName: 'ANON ELIGIBLE_014',
    medicalRecordNumber: 'ELG014',
    dateOfBirth: '1994-03-15',
    currentAge: 31,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Lung nodule detected on routine screening',
        stage: 'T1aN0M0'
      }
    },
    emrData: {
      bloodPressure: '118/75',
      heartRate: 62,
      temperature: 98.4,
      weight: 165,
      height: 69,
      allergies: ['Penicillin'],
      medications: ['Aspirin'],
      medicalHistory: ['Seasonal allergies'],
      chiefComplaint: 'Asymptomatic lung nodule',
      symptoms: []
    },
    findings: {
      nodule: { presence: true, score: 0.84 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 92,
      status: 'eligible',
      screeningDate: '2025-01-14',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-14'
  },

  // NOT ELIGIBLE: Age 47 (borderline), Heart rate 82
  {
    id: '15',
    firstName: 'ANON',
    lastName: 'BORDERLINE_015',
    fullName: 'ANON BORDERLINE_015',
    medicalRecordNumber: 'BOR015',
    dateOfBirth: '1978-06-20',
    currentAge: 47,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Persistent dry cough',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '135/88',
      heartRate: 82,
      temperature: 98.7,
      weight: 185,
      height: 71,
      allergies: ['Sulfa drugs'],
      medications: ['Metformin', 'Atenolol'],
      medicalHistory: ['Diabetes Type 2', 'Hypertension'],
      chiefComplaint: 'Dry cough for 3 weeks',
      symptoms: ['Dry cough', 'Mild fatigue']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.75 },
      pneumonia: { presence: true, score: 0.42 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 38,
      status: 'ineligible',
      screeningDate: '2025-01-13',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-13'
  },

  // ELIGIBLE: Male, Age 26, TB present, Normal vitals
  {
    id: '16',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_016',
    fullName: 'ANON ELIGIBLE_016',
    medicalRecordNumber: 'ELG016',
    dateOfBirth: '1999-09-10',
    currentAge: 26,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Tuberculosis screening positive',
        stage: 'Active TB'
      }
    },
    emrData: {
      bloodPressure: '110/68',
      heartRate: 56,
      temperature: 98.3,
      weight: 158,
      height: 67,
      allergies: ['None known'],
      medications: ['Rifampin', 'Isoniazid'],
      medicalHistory: ['Tuberculosis'],
      chiefComplaint: 'TB treatment monitoring',
      symptoms: ['Night sweats', 'Weight loss']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.95 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 88,
      status: 'eligible',
      screeningDate: '2025-01-12',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-12'
  },

  // NOT ELIGIBLE: Female gender
  {
    id: '17',
    firstName: 'ANON',
    lastName: 'FEMALE_017',
    fullName: 'ANON FEMALE_017',
    medicalRecordNumber: 'FEM017',
    dateOfBirth: '1995-12-01',
    currentAge: 30,
    gender: 'female',
    diagnosis: {
      primary: {
        description: 'Chest pain with abnormal imaging',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '108/65',
      heartRate: 68,
      temperature: 98.1,
      weight: 125,
      height: 65,
      allergies: ['Latex', 'Codeine'],
      medications: ['Oral contraceptive'],
      medicalHistory: ['Migraine'],
      chiefComplaint: 'Intermittent chest pain',
      symptoms: ['Chest pain', 'Headache']
    },
    findings: {
      nodule: { presence: true, score: 0.71 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 15,
      status: 'ineligible',
      screeningDate: '2025-01-11',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-11'
  },

  // ELIGIBLE: Male, Age 33, Multiple findings
  {
    id: '18',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_018',
    fullName: 'ANON ELIGIBLE_018',
    medicalRecordNumber: 'ELG018',
    dateOfBirth: '1992-04-22',
    currentAge: 33,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Multiple pulmonary nodules',
        stage: 'T2N0M0'
      }
    },
    emrData: {
      bloodPressure: '122/78',
      heartRate: 64,
      temperature: 98.5,
      weight: 172,
      height: 70,
      allergies: ['Shellfish'],
      medications: ['Albuterol inhaler'],
      medicalHistory: ['Asthma', 'Exercise-induced bronchospasm'],
      chiefComplaint: 'Multiple lung nodules on CT',
      symptoms: ['Occasional wheezing']
    },
    findings: {
      nodule: { presence: true, score: 0.91 },
      tuberculosis: { presence: true, score: 0.68 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 85,
      status: 'eligible',
      screeningDate: '2025-01-10',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-10'
  },

  // NOT ELIGIBLE: High heart rate (89 BPM)
  {
    id: '19',
    firstName: 'ANON',
    lastName: 'TACHYCARDIA_019',
    fullName: 'ANON TACHYCARDIA_019',
    medicalRecordNumber: 'TAC019',
    dateOfBirth: '1990-07-18',
    currentAge: 35,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Tachycardia with lung findings',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '145/95',
      heartRate: 89,
      temperature: 99.0,
      weight: 195,
      height: 73,
      allergies: ['None known'],
      medications: ['Lisinopril', 'Hydrochlorothiazide'],
      medicalHistory: ['Hypertension', 'Anxiety disorder'],
      chiefComplaint: 'Palpitations and chest tightness',
      symptoms: ['Palpitations', 'Chest tightness', 'Anxiety']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.77 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 25,
      status: 'ineligible',
      screeningDate: '2025-01-09',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-09'
  },

  // ELIGIBLE: Young male with TB
  {
    id: '20',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_020',
    fullName: 'ANON ELIGIBLE_020',
    medicalRecordNumber: 'ELG020',
    dateOfBirth: '2001-11-30',
    currentAge: 24,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/775358/pexels-photo-775358.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Early-stage tuberculosis',
        stage: 'Pulmonary TB'
      }
    },
    emrData: {
      bloodPressure: '115/70',
      heartRate: 58,
      temperature: 98.2,
      weight: 145,
      height: 66,
      allergies: ['Dust mites'],
      medications: ['Multivitamin'],
      medicalHistory: ['Seasonal rhinitis'],
      chiefComplaint: 'Positive TB screening',
      symptoms: ['Mild cough']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.93 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 94,
      status: 'eligible',
      screeningDate: '2025-01-08',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-08'
  },

  // NOT ELIGIBLE: COVID-19 positive
  {
    id: '21',
    firstName: 'ANON',
    lastName: 'COVID_021',
    fullName: 'ANON COVID_021',
    medicalRecordNumber: 'COV021',
    dateOfBirth: '1988-02-14',
    currentAge: 37,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'COVID-19 with pulmonary involvement',
        stage: 'Acute infection'
      }
    },
    emrData: {
      bloodPressure: '128/82',
      heartRate: 76,
      temperature: 100.4,
      weight: 168,
      height: 68,
      allergies: ['None known'],
      medications: ['Acetaminophen', 'Dexamethasone'],
      medicalHistory: ['Hypertension'],
      chiefComplaint: 'COVID-19 symptoms with breathing difficulty',
      symptoms: ['Fever', 'Cough', 'Shortness of breath', 'Fatigue']
    },
    findings: {
      covid19: { presence: true, score: 0.96 },
      pneumonia: { presence: true, score: 0.85 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 8,
      status: 'ineligible',
      screeningDate: '2025-01-07',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-07'
  },

  // ELIGIBLE: Male, Age 29, Nodule detected
  {
    id: '22',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_022',
    fullName: 'ANON ELIGIBLE_022',
    medicalRecordNumber: 'ELG022',
    dateOfBirth: '1996-05-03',
    currentAge: 29,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/936019/pexels-photo-936019.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Solitary pulmonary nodule',
        stage: 'T1aN0M0'
      }
    },
    emrData: {
      bloodPressure: '112/72',
      heartRate: 60,
      temperature: 98.3,
      weight: 162,
      height: 69,
      allergies: ['Pollen', 'Cat dander'],
      medications: ['Cetirizine'],
      medicalHistory: ['Allergic rhinitis'],
      chiefComplaint: 'Incidental lung nodule on chest X-ray',
      symptoms: []
    },
    findings: {
      nodule: { presence: true, score: 0.89 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 91,
      status: 'eligible',
      screeningDate: '2025-01-06',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-06'
  },

  // NOT ELIGIBLE: Age 52 (too old)
  {
    id: '23',
    firstName: 'ANON',
    lastName: 'OLDER_023',
    fullName: 'ANON OLDER_023',
    medicalRecordNumber: 'OLD023',
    dateOfBirth: '1973-08-17',
    currentAge: 52,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Chronic obstructive pulmonary disease',
        stage: 'GOLD 2'
      }
    },
    emrData: {
      bloodPressure: '140/90',
      heartRate: 72,
      temperature: 98.6,
      weight: 180,
      height: 71,
      allergies: ['None known'],
      medications: ['Albuterol', 'Tiotropium', 'Prednisone'],
      medicalHistory: ['COPD', 'Former smoker (30 pack-years)'],
      chiefComplaint: 'Worsening shortness of breath',
      symptoms: ['Dyspnea', 'Chronic cough', 'Sputum production']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.72 },
      pneumonia: { presence: true, score: 0.58 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 22,
      status: 'ineligible',
      screeningDate: '2025-01-05',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-05'
  },

  // ELIGIBLE: Male, Age 27, TB positive
  {
    id: '24',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_024',
    fullName: 'ANON ELIGIBLE_024',
    medicalRecordNumber: 'ELG024',
    dateOfBirth: '1998-01-25',
    currentAge: 27,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1139743/pexels-photo-1139743.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Latent tuberculosis infection',
        stage: 'Latent TB'
      }
    },
    emrData: {
      bloodPressure: '108/65',
      heartRate: 55,
      temperature: 98.1,
      weight: 150,
      height: 67,
      allergies: ['Penicillin', 'Iodine'],
      medications: ['Isoniazid'],
      medicalHistory: ['Latent tuberculosis'],
      chiefComplaint: 'Latent TB treatment',
      symptoms: []
    },
    findings: {
      tuberculosis: { presence: true, score: 0.87 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 89,
      status: 'eligible',
      screeningDate: '2025-01-04',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-04'
  },

  // NOT ELIGIBLE: Female with nodule
  {
    id: '25',
    firstName: 'ANON',
    lastName: 'FEMALE_025',
    fullName: 'ANON FEMALE_025',
    medicalRecordNumber: 'FEM025',
    dateOfBirth: '1991-10-12',
    currentAge: 34,
    gender: 'female',
    diagnosis: {
      primary: {
        description: 'Bilateral pulmonary nodules',
        stage: 'T2N0M0'
      }
    },
    emrData: {
      bloodPressure: '116/74',
      heartRate: 66,
      temperature: 98.4,
      weight: 140,
      height: 66,
      allergies: ['Sulfonamides'],
      medications: ['Levothyroxine'],
      medicalHistory: ['Hypothyroidism'],
      chiefComplaint: 'Multiple lung nodules detected',
      symptoms: ['Mild fatigue']
    },
    findings: {
      nodule: { presence: true, score: 0.82 },
      tuberculosis: { presence: true, score: 0.45 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 12,
      status: 'ineligible',
      screeningDate: '2025-01-03',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-03'
  },

  // ELIGIBLE: Male, Age 32, Both TB and nodule
  {
    id: '26',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_026',
    fullName: 'ANON ELIGIBLE_026',
    medicalRecordNumber: 'ELG026',
    dateOfBirth: '1993-03-08',
    currentAge: 32,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Tuberculosis with pulmonary nodule',
        stage: 'Active TB with nodule'
      }
    },
    emrData: {
      bloodPressure: '120/76',
      heartRate: 61,
      temperature: 98.7,
      weight: 170,
      height: 70,
      allergies: ['Morphine'],
      medications: ['Rifampin', 'Isoniazid', 'Ethambutol'],
      medicalHistory: ['Tuberculosis'],
      chiefComplaint: 'TB treatment with concurrent nodule',
      symptoms: ['Night sweats', 'Weight loss', 'Fatigue']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.94 },
      nodule: { presence: true, score: 0.86 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 96,
      status: 'eligible',
      screeningDate: '2025-01-02',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-02'
  },

  // PENDING: Incomplete data - Missing vital signs
  {
    id: '27',
    firstName: 'ANON',
    lastName: 'INCOMPLETE_027',
    fullName: 'ANON INCOMPLETE_027',
    medicalRecordNumber: 'INC027',
    dateOfBirth: '1995-06-19',
    currentAge: 30,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Abnormal chest imaging',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: undefined,
      heartRate: undefined,
      temperature: 98.5,
      weight: 165,
      height: 68,
      allergies: ['None known'],
      medications: ['Albuterol PRN'],
      medicalHistory: ['Mild asthma'],
      chiefComplaint: 'Abnormal chest X-ray findings',
      symptoms: ['Occasional wheeze']
    },
    findings: {
      nodule: { presence: true, score: 0.73 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 45,
      status: 'pending',
      screeningDate: '2025-01-01',
      missingDataCount: 2
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2025-01-01'
  },

  // NOT ELIGIBLE: Heart rate 91 (too high)
  {
    id: '28',
    firstName: 'ANON',
    lastName: 'TACHYCARDIA_028',
    fullName: 'ANON TACHYCARDIA_028',
    medicalRecordNumber: 'TAC028',
    dateOfBirth: '1989-09-05',
    currentAge: 36,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Sinus tachycardia with lung findings',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '132/84',
      heartRate: 91,
      temperature: 98.8,
      weight: 178,
      height: 71,
      allergies: ['Codeine'],
      medications: ['Metoprolol', 'Aspirin'],
      medicalHistory: ['Tachycardia', 'Mitral valve prolapse'],
      chiefComplaint: 'Fast heart rate with chest symptoms',
      symptoms: ['Palpitations', 'Chest discomfort']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.69 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 18,
      status: 'ineligible',
      screeningDate: '2024-12-31',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-31'
  },

  // ELIGIBLE: Male, Age 23, High TB score
  {
    id: '29',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_029',
    fullName: 'ANON ELIGIBLE_029',
    medicalRecordNumber: 'ELG029',
    dateOfBirth: '2002-04-11',
    currentAge: 23,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Active pulmonary tuberculosis',
        stage: 'Cavitary TB'
      }
    },
    emrData: {
      bloodPressure: '105/62',
      heartRate: 59,
      temperature: 99.1,
      weight: 142,
      height: 66,
      allergies: ['None known'],
      medications: ['Rifampin', 'Isoniazid', 'Pyrazinamide', 'Ethambutol'],
      medicalHistory: ['Tuberculosis', 'Malnutrition'],
      chiefComplaint: 'Active TB treatment',
      symptoms: ['Weight loss', 'Night sweats', 'Hemoptysis']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.98 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 87,
      status: 'eligible',
      screeningDate: '2024-12-30',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-30'
  },

  // NOT ELIGIBLE: Age 19 (too young)
  {
    id: '30',
    firstName: 'ANON',
    lastName: 'YOUNG_030',
    fullName: 'ANON YOUNG_030',
    medicalRecordNumber: 'YOU030',
    dateOfBirth: '2006-02-28',
    currentAge: 19,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Suspected tuberculosis exposure',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '102/58',
      heartRate: 65,
      temperature: 98.2,
      weight: 135,
      height: 65,
      allergies: ['None known'],
      medications: ['None'],
      medicalHistory: ['TB exposure'],
      chiefComplaint: 'TB exposure screening',
      symptoms: []
    },
    findings: {
      tuberculosis: { presence: true, score: 0.45 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 35,
      status: 'ineligible',
      screeningDate: '2024-12-29',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-29'
  },

  // ELIGIBLE: Male, Age 34, Multiple positive findings
  {
    id: '31',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_031',
    fullName: 'ANON ELIGIBLE_031',
    medicalRecordNumber: 'ELG031',
    dateOfBirth: '1991-07-15',
    currentAge: 34,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Complex pulmonary pathology',
        stage: 'T2N1M0'
      }
    },
    emrData: {
      bloodPressure: '118/72',
      heartRate: 63,
      temperature: 98.6,
      weight: 168,
      height: 69,
      allergies: ['Contrast dye'],
      medications: ['Prednisone', 'Albuterol'],
      medicalHistory: ['Sarcoidosis', 'Previous pneumonia'],
      chiefComplaint: 'Multiple lung abnormalities',
      symptoms: ['Dyspnea on exertion', 'Dry cough']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.83 },
      nodule: { presence: true, score: 0.79 },
      pneumonia: { presence: true, score: 0.52 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 82,
      status: 'eligible',
      screeningDate: '2024-12-28',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-28'
  },

  // NOT ELIGIBLE: Pneumonia primary (COVID-19 related)
  {
    id: '32',
    firstName: 'ANON',
    lastName: 'PNEUMONIA_032',
    fullName: 'ANON PNEUMONIA_032',
    medicalRecordNumber: 'PNE032',
    dateOfBirth: '1986-11-03',
    currentAge: 39,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Post-COVID pneumonia',
        stage: 'Resolving pneumonia'
      }
    },
    emrData: {
      bloodPressure: '125/80',
      heartRate: 78,
      temperature: 99.8,
      weight: 175,
      height: 70,
      allergies: ['Penicillin'],
      medications: ['Azithromycin', 'Prednisone'],
      medicalHistory: ['COVID-19', 'Post-COVID syndrome'],
      chiefComplaint: 'Persistent pneumonia after COVID',
      symptoms: ['Productive cough', 'Fatigue', 'Low-grade fever']
    },
    findings: {
      covid19: { presence: true, score: 0.78 },
      pneumonia: { presence: true, score: 0.91 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 5,
      status: 'ineligible',
      screeningDate: '2024-12-27',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-27'
  },

  // ELIGIBLE: Male, Age 25, Strong nodule finding
  {
    id: '33',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_033',
    fullName: 'ANON ELIGIBLE_033',
    medicalRecordNumber: 'ELG033',
    dateOfBirth: '2000-08-22',
    currentAge: 25,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Large pulmonary nodule',
        stage: 'T1bN0M0'
      }
    },
    emrData: {
      bloodPressure: '110/68',
      heartRate: 57,
      temperature: 98.1,
      weight: 155,
      height: 67,
      allergies: ['Latex'],
      medications: ['None'],
      medicalHistory: ['None significant'],
      chiefComplaint: 'Large lung nodule on screening',
      symptoms: []
    },
    findings: {
      nodule: { presence: true, score: 0.95 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 95,
      status: 'eligible',
      screeningDate: '2024-12-26',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-26'
  },

  // NOT ELIGIBLE: Female with excellent findings
  {
    id: '34',
    firstName: 'ANON',
    lastName: 'FEMALE_034',
    fullName: 'ANON FEMALE_034',
    medicalRecordNumber: 'FEM034',
    dateOfBirth: '1993-12-07',
    currentAge: 32,
    gender: 'female',
    diagnosis: {
      primary: {
        description: 'Early-stage lung adenocarcinoma',
        stage: 'T1aN0M0'
      }
    },
    emrData: {
      bloodPressure: '108/65',
      heartRate: 62,
      temperature: 98.3,
      weight: 128,
      height: 65,
      allergies: ['None known'],
      medications: ['None'],
      medicalHistory: ['None significant'],
      chiefComplaint: 'Incidental lung mass',
      symptoms: []
    },
    findings: {
      nodule: { presence: true, score: 0.97 },
      tuberculosis: { presence: true, score: 0.91 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 5,
      status: 'ineligible',
      screeningDate: '2024-12-25',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-25'
  },

  // ELIGIBLE: Male, Age 30, Moderate findings
  {
    id: '35',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_035',
    fullName: 'ANON ELIGIBLE_035',
    medicalRecordNumber: 'ELG035',
    dateOfBirth: '1995-01-14',
    currentAge: 30,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1484794/pexels-photo-1484794.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Chronic cough with imaging abnormalities',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '114/73',
      heartRate: 64,
      temperature: 98.4,
      weight: 163,
      height: 68,
      allergies: ['Sulfa'],
      medications: ['Dextromethorphan'],
      medicalHistory: ['Chronic bronchitis'],
      chiefComplaint: 'Persistent cough with abnormal CT',
      symptoms: ['Chronic cough', 'Sputum production']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.74 },
      nodule: { presence: true, score: 0.68 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 78,
      status: 'eligible',
      screeningDate: '2024-12-24',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-24'
  },

  // NOT ELIGIBLE: Age 46 (borderline), High HR
  {
    id: '36',
    firstName: 'ANON',
    lastName: 'BORDERLINE_036',
    fullName: 'ANON BORDERLINE_036',
    medicalRecordNumber: 'BOR036',
    dateOfBirth: '1979-05-30',
    currentAge: 46,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Smoker with lung nodules',
        stage: 'T1aN0M0'
      }
    },
    emrData: {
      bloodPressure: '138/89',
      heartRate: 84,
      temperature: 98.9,
      weight: 185,
      height: 72,
      allergies: ['None known'],
      medications: ['Nicotine patch'],
      medicalHistory: ['Smoking (20 pack-years)', 'Hypertension'],
      chiefComplaint: 'Lung nodules in smoker',
      symptoms: ['Chronic cough', 'Shortness of breath']
    },
    findings: {
      nodule: { presence: true, score: 0.85 },
      tuberculosis: { presence: true, score: 0.58 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 28,
      status: 'ineligible',
      screeningDate: '2024-12-23',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-23'
  },

  // ELIGIBLE: Male, Age 28, Both TB and nodule
  {
    id: '37',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_037',
    fullName: 'ANON ELIGIBLE_037',
    medicalRecordNumber: 'ELG037',
    dateOfBirth: '1997-09-16',
    currentAge: 28,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1559486/pexels-photo-1559486.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'TB with concurrent lung nodule',
        stage: 'Active TB + T1aN0M0'
      }
    },
    emrData: {
      bloodPressure: '116/71',
      heartRate: 59,
      temperature: 99.0,
      weight: 157,
      height: 68,
      allergies: ['Iodine'],
      medications: ['RIPE regimen (4-drug TB treatment)'],
      medicalHistory: ['Tuberculosis', 'Contact tracing positive'],
      chiefComplaint: 'TB treatment with incidental nodule',
      symptoms: ['Night sweats', 'Weight loss', 'Fatigue']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.92 },
      nodule: { presence: true, score: 0.88 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 93,
      status: 'eligible',
      screeningDate: '2024-12-22',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-22'
  },

  // PENDING: Missing critical EMR data
  {
    id: '38',
    firstName: 'ANON',
    lastName: 'INCOMPLETE_038',
    fullName: 'ANON INCOMPLETE_038',
    medicalRecordNumber: 'INC038',
    dateOfBirth: '1994-04-07',
    currentAge: 31,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Pending workup for lung abnormality',
        stage: 'Unknown'
      }
    },
    emrData: undefined,
    findings: {
      nodule: { presence: true, score: 0.76 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 40,
      status: 'pending',
      screeningDate: '2024-12-21',
      missingDataCount: 8
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-21'
  },

  // NOT ELIGIBLE: Cardiomegaly primary finding
  {
    id: '39',
    firstName: 'ANON',
    lastName: 'CARDIAC_039',
    fullName: 'ANON CARDIAC_039',
    medicalRecordNumber: 'CAR039',
    dateOfBirth: '1987-08-12',
    currentAge: 38,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'Enlarged heart with lung changes',
        stage: 'Cardiomegaly'
      }
    },
    emrData: {
      bloodPressure: '155/95',
      heartRate: 92,
      temperature: 98.7,
      weight: 210,
      height: 72,
      allergies: ['ACE inhibitors'],
      medications: ['Amlodipine', 'Furosemide', 'Metoprolol'],
      medicalHistory: ['Congestive heart failure', 'Hypertension', 'Obesity'],
      chiefComplaint: 'Heart failure with lung congestion',
      symptoms: ['Shortness of breath', 'Leg swelling', 'Fatigue']
    },
    findings: {
      cardiomegaly: { presence: true, score: 0.94 },
      tuberculosis: { presence: true, score: 0.32 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 8,
      status: 'ineligible',
      screeningDate: '2024-12-20',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-20'
  },

  // ELIGIBLE: Male, Age 26, Strong TB score
  {
    id: '40',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_040',
    fullName: 'ANON ELIGIBLE_040',
    medicalRecordNumber: 'ELG040',
    dateOfBirth: '1999-12-05',
    currentAge: 26,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Newly diagnosed tuberculosis',
        stage: 'Pulmonary TB'
      }
    },
    emrData: {
      bloodPressure: '109/66',
      heartRate: 56,
      temperature: 99.2,
      weight: 148,
      height: 66,
      allergies: ['None known'],
      medications: ['Rifampin', 'Isoniazid', 'Pyrazinamide'],
      medicalHistory: ['Recent TB diagnosis'],
      chiefComplaint: 'New tuberculosis diagnosis',
      symptoms: ['Cough', 'Night sweats', 'Weight loss', 'Fever']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.97 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 91,
      status: 'eligible',
      screeningDate: '2024-12-19',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-19'
  },

  // NOT ELIGIBLE: Age 21 (too young)
  {
    id: '41',
    firstName: 'ANON',
    lastName: 'YOUNG_041',
    fullName: 'ANON YOUNG_041',
    medicalRecordNumber: 'YOU041',
    dateOfBirth: '2004-01-18',
    currentAge: 21,
    gender: 'male',
    diagnosis: {
      primary: {
        description: 'College student with respiratory symptoms',
        stage: 'Unknown'
      }
    },
    emrData: {
      bloodPressure: '105/60',
      heartRate: 68,
      temperature: 98.3,
      weight: 140,
      height: 67,
      allergies: ['Peanuts'],
      medications: ['Albuterol PRN'],
      medicalHistory: ['Exercise-induced asthma'],
      chiefComplaint: 'Persistent cough after URI',
      symptoms: ['Dry cough', 'Fatigue']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.55 },
      nodule: { presence: true, score: 0.48 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 25,
      status: 'ineligible',
      screeningDate: '2024-12-18',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-18'
  },

  // ELIGIBLE: Male, Age 35, High-confidence nodule
  {
    id: '42',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_042',
    fullName: 'ANON ELIGIBLE_042',
    medicalRecordNumber: 'ELG042',
    dateOfBirth: '1990-03-25',
    currentAge: 35,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'High-probability lung nodule',
        stage: 'T1aN0M0'
      }
    },
    emrData: {
      bloodPressure: '121/78',
      heartRate: 61,
      temperature: 98.2,
      weight: 172,
      height: 70,
      allergies: ['Shellfish'],
      medications: ['Lisinopril'],
      medicalHistory: ['Mild hypertension'],
      chiefComplaint: 'Suspicious lung nodule on CT',
      symptoms: []
    },
    findings: {
      nodule: { presence: true, score: 0.93 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 86,
      status: 'eligible',
      screeningDate: '2024-12-17',
      missingDataCount: 0
    },
    workspace: 'Displayy',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-17'
  },

  // ELIGIBLE: Male, Age 33, Both conditions present
  {
    id: '43',
    firstName: 'ANON',
    lastName: 'ELIGIBLE_043',
    fullName: 'ANON ELIGIBLE_043',
    medicalRecordNumber: 'ELG043',
    dateOfBirth: '1992-07-09',
    currentAge: 33,
    gender: 'male',
    thumbnail: 'https://images.pexels.com/photos/1468379/pexels-photo-1468379.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    diagnosis: {
      primary: {
        description: 'Complex respiratory pathology',
        stage: 'TB + T1bN0M0'
      }
    },
    emrData: {
      bloodPressure: '117/74',
      heartRate: 58,
      temperature: 98.8,
      weight: 164,
      height: 69,
      allergies: ['Penicillin', 'Sulfa'],
      medications: ['Rifampin', 'Isoniazid', 'Ethambutol'],
      medicalHistory: ['Tuberculosis', 'Drug allergies'],
      chiefComplaint: 'TB with concurrent lung mass',
      symptoms: ['Cough', 'Weight loss', 'Night sweats']
    },
    findings: {
      tuberculosis: { presence: true, score: 0.89 },
      nodule: { presence: true, score: 0.91 }
    },
    latestAssessment: {
      protocolId: 'LC-2025-001',
      overallScore: 88,
      status: 'eligible',
      screeningDate: '2024-12-16',
      missingDataCount: 0
    },
    workspace: 'Naveen Workspace',
    aiSupported: true,
    studyParticipation: [],
    createdAt: '2024-12-16'
  }
];

const PatientsPage: React.FC = () => {
  const [patients] = useState(mockPatients);
  const [filteredPatients, setFilteredPatients] = useState(mockPatients);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [screeningDialogOpen, setScreeningDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [scoreFilter, setScoreFilter] = useState('all');
  const [isScreening, setIsScreening] = useState(false);

  // Filter patients based on search and filters
  React.useEffect(() => {
    let filtered = patients.filter(patient => {
      const matchesSearch = !searchTerm ||
        patient.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.medicalRecordNumber.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus = statusFilter === 'all' || patient.latestAssessment?.status === statusFilter;

      const matchesScore = scoreFilter === 'all' ||
        (scoreFilter === 'high' && (patient.latestAssessment?.overallScore || 0) >= 80) ||
        (scoreFilter === 'medium' && (patient.latestAssessment?.overallScore || 0) >= 50 && (patient.latestAssessment?.overallScore || 0) < 80) ||
        (scoreFilter === 'low' && (patient.latestAssessment?.overallScore || 0) < 50);

      return matchesSearch && matchesStatus && matchesScore;
    });

    setFilteredPatients(filtered);
  }, [patients, searchTerm, statusFilter, scoreFilter]);

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'eligible':
        return 'success';
      case 'ineligible':
        return 'error';
      case 'pending':
        return 'warning';
      case 'screen_failed':
        return 'error';
      default:
        return 'default';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'success';
    if (score >= 70) return 'warning';
    return 'error';
  };

  const handleBatchScreening = async () => {
    setIsScreening(true);
    // Simulate batch screening
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsScreening(false);
    setScreeningDialogOpen(false);
  };


  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Patient Screening
          </Typography>
          <Typography variant="body1" color="text.secondary">
            AI-powered eligibility assessment and patient matching
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<SmartToy />}
            onClick={() => setScreeningDialogOpen(true)}
          >
            Batch Screening
          </Button>
          <Button
            variant="contained"
            startIcon={<PersonAdd />}
          >
            Add Patient
          </Button>
        </Box>
      </Box>

      {/* Summary Cards */}
      <Box display="flex" gap={3} mb={4} flexWrap="wrap">
        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Total Patients
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {patients.length}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Eligible
              </Typography>
              <Typography variant="h4" fontWeight={700} color="success.main">
                {patients.filter(p => p.latestAssessment?.status === 'eligible').length}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Pending Review
              </Typography>
              <Typography variant="h4" fontWeight={700} color="warning.main">
                {patients.filter(p => p.latestAssessment?.status === 'pending').length}
              </Typography>
            </CardContent>
          </Card>
        </Box>
        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Average Score
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {Math.round(patients.reduce((acc, p) => acc + (p.latestAssessment?.overallScore || 0), 0) / patients.length)}%
              </Typography>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box display="flex" gap={3} alignItems="center" flexWrap="wrap">
            <Box flex="2" minWidth="300px">
              <TextField
                fullWidth
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                size="small"
              />
            </Box>
            <Box flex="1" minWidth="200px">
              <FormControl fullWidth size="small">
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  label="Status"
                >
                  <MenuItem value="all">All Status</MenuItem>
                  <MenuItem value="eligible">Eligible</MenuItem>
                  <MenuItem value="pending">Pending</MenuItem>
                  <MenuItem value="ineligible">Ineligible</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box flex="1" minWidth="200px">
              <FormControl fullWidth size="small">
                <InputLabel>Score Range</InputLabel>
                <Select
                  value={scoreFilter}
                  onChange={(e) => setScoreFilter(e.target.value)}
                  label="Score Range"
                >
                  <MenuItem value="all">All Scores</MenuItem>
                  <MenuItem value="high">High (80%+)</MenuItem>
                  <MenuItem value="medium">Medium (50-79%)</MenuItem>
                  <MenuItem value="low">Low (&lt;50%)</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box flex="0 0 auto" minWidth="120px">
              <Button
                fullWidth
                variant="outlined"
                startIcon={<Download />}
              >
                Export
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Debug Info */}
      <Card sx={{ mb: 2, p: 2, backgroundColor: 'info.main', color: 'white' }}>
        <Typography variant="body2">
          Debug: Showing {filteredPatients.length} of {patients.length} total patients
        </Typography>
      </Card>

      {/* Patient Cards Grid */}
      <Box
        display="grid"
        gridTemplateColumns="repeat(auto-fill, minmax(400px, 1fr))"
        gap={3}
      >
        {filteredPatients.map((patient) => (
          <Card key={patient.id} sx={{ p: 3 }}>
            <Box display="flex" alignItems="center" mb={2}>
              <Avatar sx={{ width: 40, height: 40, mr: 2, bgcolor: 'primary.main' }}>
                {patient.firstName[0]}{patient.lastName[0]}
              </Avatar>
              <Box flex={1}>
                <Typography variant="h6" fontWeight={700}>
                  {patient.fullName}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  MRN: {patient.medicalRecordNumber}
                </Typography>
              </Box>
              <Chip
                label={patient.latestAssessment?.status || 'not screened'}
                size="small"
                color={getStatusColor(patient.latestAssessment?.status)}
                variant="outlined"
              />
            </Box>

            <Box display="flex" gap={4} mb={2}>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  📅 {patient.currentAge} years old
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  {patient.gender === 'male' ? '👤' : '👩'} {patient.gender}
                </Typography>
              </Box>
            </Box>

            {patient.latestAssessment && (
              <Box mb={3}>
                <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                  <Typography variant="body2" fontWeight={600}>
                    📊 Eligibility Score
                  </Typography>
                  <Typography variant="h6" fontWeight={700} color={getScoreColor(patient.latestAssessment.overallScore)}>
                    {patient.latestAssessment.overallScore}%
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={patient.latestAssessment.overallScore}
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: patient.latestAssessment.overallScore >= 90 ? 'success.main' :
                                     patient.latestAssessment.overallScore >= 70 ? 'warning.main' : 'error.main'
                    }
                  }}
                />
              </Box>
            )}

            <Box display="flex" gap={2}>
              <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={() => {
                  setSelectedPatient(patient);
                  setDetailsDialogOpen(true);
                }}
                sx={{ bgcolor: '#ff6b6b', '&:hover': { bgcolor: '#ff5252' } }}
              >
                View Details
              </Button>
              <Button
                variant="outlined"
                color="primary"
                fullWidth
                onClick={() => {
                  // Handle assessment logic here
                  console.log('Assess patient:', patient.id);
                }}
              >
                Assess
              </Button>
            </Box>
          </Card>
        ))}
      </Box>

      {/* Patient Details Dialog */}
      <Dialog open={detailsDialogOpen} onClose={() => setDetailsDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar>
              {selectedPatient?.firstName[0]}{selectedPatient?.lastName[0]}
            </Avatar>
            <Box>
              <Typography variant="h6">{selectedPatient?.fullName}</Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedPatient?.medicalRecordNumber}
              </Typography>
            </Box>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedPatient && (
            <Box>
              <Box display="flex" gap={2} mb={3} flexWrap="wrap">
                <Box flex="1" minWidth="200px">
                  <Typography variant="body2" color="text.secondary">Age</Typography>
                  <Typography variant="body1">{selectedPatient.currentAge}</Typography>
                </Box>
                <Box flex="1" minWidth="200px">
                  <Typography variant="body2" color="text.secondary">Gender</Typography>
                  <Typography variant="body1">{selectedPatient.gender}</Typography>
                </Box>
                <Box width="100%">
                  <Typography variant="body2" color="text.secondary">Primary Diagnosis</Typography>
                  <Typography variant="body1">
                    {selectedPatient.diagnosis.primary.description} - Stage {selectedPatient.diagnosis.primary.stage}
                  </Typography>
                </Box>
              </Box>

              {selectedPatient.latestAssessment && (
                <Box>
                  <Typography variant="h6" gutterBottom fontWeight={600}>
                    Latest Eligibility Assessment
                  </Typography>
                  <Box mb={2}>
                    <Box display="flex" alignItems="center" gap={2} mb={2}>
                      <Chip
                        label={`${selectedPatient.latestAssessment.overallScore}%`}
                        color={getScoreColor(selectedPatient.latestAssessment.overallScore)}
                        size="medium"
                      />
                      <Chip
                        label={selectedPatient.latestAssessment.status}
                        color={getStatusColor(selectedPatient.latestAssessment.status)}
                        variant="outlined"
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Screened on {new Date(selectedPatient.latestAssessment.screeningDate).toLocaleDateString()}
                    </Typography>
                  </Box>

                  {selectedPatient.latestAssessment.missingDataCount > 0 && (
                    <Alert severity="warning" sx={{ mb: 2 }}>
                      <Typography variant="body2">
                        {selectedPatient.latestAssessment.missingDataCount} data field(s) missing for complete assessment
                      </Typography>
                    </Alert>
                  )}

                  <Typography variant="body2" mb={2}>
                    <strong>AI Reasoning:</strong> Patient scored {selectedPatient.latestAssessment.overallScore}%
                    based on available clinical data. {selectedPatient.latestAssessment.status === 'eligible' ?
                    'Patient appears eligible for the study.' :
                    selectedPatient.latestAssessment.status === 'ineligible' ?
                    'Patient appears ineligible for the study.' :
                    'Manual review required to determine final eligibility.'}
                  </Typography>
                </Box>
              )}
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDetailsDialogOpen(false)}>
            Close
          </Button>
          <Button variant="contained" startIcon={<PlayArrow />}>
            Run New Assessment
          </Button>
        </DialogActions>
      </Dialog>

      {/* Batch Screening Dialog */}
      <Dialog open={screeningDialogOpen} onClose={() => setScreeningDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box display="flex" alignItems="center" gap={1}>
            <SmartToy />
            AI Batch Screening
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" mb={3}>
            Run AI-powered eligibility screening on all patients against the selected protocol.
          </Typography>
          <Alert severity="info" sx={{ mb: 3 }}>
            This will screen {filteredPatients.length} patient(s) and typically takes 2-3 minutes to complete.
          </Alert>
          {isScreening && (
            <Box>
              <Typography variant="body2" mb={1}>Processing patients...</Typography>
              <LinearProgress />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setScreeningDialogOpen(false)} disabled={isScreening}>
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleBatchScreening}
            disabled={isScreening}
            startIcon={<Psychology />}
          >
            {isScreening ? 'Screening...' : 'Start Screening'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PatientsPage;