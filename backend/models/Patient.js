const mongoose = require('mongoose');

const eligibilityAssessmentSchema = new mongoose.Schema({
  protocolId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Protocol',
    required: true
  },
  overallScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  status: {
    type: String,
    enum: ['eligible', 'ineligible', 'pending', 'screen_failed'],
    required: true
  },
  criteriaAssessment: [{
    criterionId: String,
    type: {
      type: String,
      enum: ['inclusion', 'exclusion']
    },
    text: String,
    met: {
      type: Boolean,
      required: true
    },
    confidence: {
      type: Number,
      min: 0,
      max: 1
    },
    reasoning: String,
    dataSource: String,
    missingData: [{
      field: String,
      description: String,
      priority: {
        type: String,
        enum: ['high', 'medium', 'low']
      }
    }]
  }],
  aiReasoning: String,
  aiModel: String,
  aiVersion: String,
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: Date,
  reviewNotes: String,
  screeningDate: {
    type: Date,
    default: Date.now
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

const consentSchema = new mongoose.Schema({
  version: String,
  status: {
    type: String,
    enum: ['pending', 'signed', 'withdrawn', 'expired'],
    default: 'pending'
  },
  signedDate: Date,
  signedBy: String, // Patient name
  witnessName: String,
  coordinatorName: String,
  documentPath: String,
  withdrawnDate: Date,
  withdrawnReason: String
});

const randomizationSchema = new mongoose.Schema({
  protocolId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Protocol',
    required: true
  },
  randomizationNumber: {
    type: String,
    required: true
  },
  treatmentArm: {
    type: String,
    required: true
  },
  stratificationFactors: {
    type: Map,
    of: String
  },
  randomizedDate: {
    type: Date,
    default: Date.now
  },
  randomizedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  kitNumber: String,
  emergencyUnblinding: {
    date: Date,
    reason: String,
    unblindedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }
});

const patientSchema = new mongoose.Schema({
  // PHI - Encrypted in production
  medicalRecordNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  dateOfBirth: {
    type: Date,
    required: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other', 'unknown'],
    required: true
  },

  // Demographics
  race: {
    type: String,
    enum: [
      'american_indian_alaska_native',
      'asian',
      'black_african_american',
      'native_hawaiian_pacific_islander',
      'white',
      'other',
      'unknown'
    ]
  },
  ethnicity: {
    type: String,
    enum: ['hispanic_latino', 'not_hispanic_latino', 'unknown']
  },
  contactInfo: {
    phone: String,
    email: String,
    address: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: {
        type: String,
        default: 'US'
      }
    }
  },

  // Medical Information
  demographics: {
    age: Number,
    weight: Number, // kg
    height: Number, // cm
    bmi: Number,
    smokingStatus: {
      type: String,
      enum: ['never', 'former', 'current', 'unknown']
    },
    packYears: Number,
    ecogPerformanceStatus: {
      type: Number,
      min: 0,
      max: 5
    }
  },

  // Diagnosis Information
  diagnosis: {
    primary: {
      icd10: String,
      description: String,
      diagnosisDate: Date
    },
    stage: {
      tnm: {
        t: String,
        n: String,
        m: String
      },
      stage: String, // e.g., "IIIA", "IV"
      stagingDate: Date
    },
    histology: {
      type: String,
      subtype: String,
      grade: String
    },
    biomarkers: [{
      name: String,
      value: String,
      unit: String,
      testDate: Date,
      method: String
    }]
  },

  // Lab Results
  laboratories: [{
    testName: String,
    value: Number,
    unit: String,
    referenceRange: String,
    testDate: Date,
    status: {
      type: String,
      enum: ['normal', 'abnormal', 'critical']
    }
  }],

  // Imaging Results
  imaging: [{
    studyType: {
      type: String,
      enum: ['ct', 'pet_ct', 'mri', 'xray', 'ultrasound', 'other']
    },
    studyDate: Date,
    findings: String,
    measurements: [{
      location: String,
      size: Number,
      unit: String
    }],
    qureAiAnalysis: {
      noduleDetected: Boolean,
      noduleCount: Number,
      maxNoduleSize: Number,
      suspiciousFindings: [String],
      confidenceScore: Number,
      analysisDate: Date
    }
  }],

  // Current Medications
  medications: [{
    name: String,
    dose: String,
    frequency: String,
    startDate: Date,
    endDate: Date,
    indication: String
  }],

  // Medical History
  medicalHistory: [{
    condition: String,
    icd10: String,
    diagnosisDate: Date,
    status: {
      type: String,
      enum: ['active', 'resolved', 'chronic']
    }
  }],

  // Protocol-specific assessments
  eligibilityAssessments: [eligibilityAssessmentSchema],

  // Study participation
  studyParticipation: [{
    protocolId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Protocol'
    },
    site: String,
    status: {
      type: String,
      enum: [
        'screened',
        'eligible',
        'consented',
        'randomized',
        'active',
        'completed',
        'withdrawn',
        'screen_failed',
        'lost_to_followup'
      ]
    },
    enrollmentDate: Date,
    completionDate: Date,
    withdrawalDate: Date,
    withdrawalReason: String,
    coordinator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    investigator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  }],

  // Consent information
  consents: [consentSchema],

  // Randomization information
  randomizations: [randomizationSchema],

  // Data sources and integration
  dataSource: {
    type: String,
    enum: ['emr', 'manual', 'import'],
    default: 'emr'
  },
  lastEmrSync: Date,
  emrId: String, // External EMR identifier

  // Metadata
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  lastModifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  tags: [String],
  notes: String,
  isArchived: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for performance and privacy
patientSchema.index({ medicalRecordNumber: 1 });
patientSchema.index({ 'eligibilityAssessments.protocolId': 1 });
patientSchema.index({ 'studyParticipation.protocolId': 1 });
patientSchema.index({ 'studyParticipation.status': 1 });
patientSchema.index({ dateOfBirth: 1 });
patientSchema.index({ createdAt: -1 });

// Virtual for full name
patientSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for current age
patientSchema.virtual('currentAge').get(function() {
  if (!this.dateOfBirth) return null;
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
});

// Method to get latest eligibility assessment for a protocol
patientSchema.methods.getLatestAssessment = function(protocolId) {
  const assessments = this.eligibilityAssessments.filter(
    a => a.protocolId.toString() === protocolId.toString()
  );
  return assessments.sort((a, b) => b.screeningDate - a.screeningDate)[0];
};

// Method to check if patient is currently in a study
patientSchema.methods.isInStudy = function(protocolId) {
  const participation = this.studyParticipation.find(
    p => p.protocolId.toString() === protocolId.toString()
  );
  return participation && ['consented', 'randomized', 'active'].includes(participation.status);
};

// Method to get active studies
patientSchema.methods.getActiveStudies = function() {
  return this.studyParticipation.filter(
    p => ['consented', 'randomized', 'active'].includes(p.status)
  );
};

// Remove sensitive data from JSON output based on user permissions
patientSchema.methods.toJSON = function() {
  const patient = this.toObject();

  // In a production system, you would check user permissions here
  // and potentially mask or remove PHI based on user role

  return patient;
};

module.exports = mongoose.model('Patient', patientSchema);