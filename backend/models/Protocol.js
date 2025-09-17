const mongoose = require('mongoose');

const criterionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['inclusion', 'exclusion'],
    required: true
  },
  category: {
    type: String,
    enum: ['demographics', 'medical_history', 'laboratory', 'imaging', 'medications', 'other'],
    required: true
  },
  text: {
    type: String,
    required: true
  },
  structured: {
    field: String, // e.g., 'age', 'gender', 'smoking_status'
    operator: {
      type: String,
      enum: ['equals', 'not_equals', 'greater_than', 'less_than', 'greater_equal', 'less_equal', 'contains', 'not_contains', 'between', 'in', 'not_in']
    },
    value: mongoose.Schema.Types.Mixed, // Can be string, number, array, etc.
    unit: String // e.g., 'years', 'mg/dL', 'pack-years'
  },
  priority: {
    type: String,
    enum: ['high', 'medium', 'low'],
    default: 'medium'
  },
  aiConfidence: {
    type: Number,
    min: 0,
    max: 1,
    default: 0
  },
  reviewed: {
    type: Boolean,
    default: false
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: Date,
  notes: String
});

const protocolSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  protocolNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    uppercase: true
  },
  sponsor: {
    type: String,
    required: true,
    trim: true
  },
  phase: {
    type: String,
    enum: ['I', 'II', 'III', 'IV', 'I/II', 'II/III'],
    required: true
  },
  indication: {
    type: String,
    required: true,
    trim: true
  },
  targetEnrollment: {
    type: Number,
    required: true,
    min: 1
  },
  studyType: {
    type: String,
    enum: ['interventional', 'observational'],
    required: true
  },
  design: {
    type: String,
    enum: ['randomized', 'single-arm', 'crossover', 'factorial', 'dose-escalation'],
    required: true
  },
  primaryEndpoint: {
    type: String,
    required: true,
    trim: true
  },
  secondaryEndpoints: [{
    type: String,
    trim: true
  }],
  inclusionCriteria: [criterionSchema],
  exclusionCriteria: [criterionSchema],
  originalDocument: {
    filename: String,
    originalname: String,
    mimetype: String,
    size: Number,
    path: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  },
  processingStatus: {
    type: String,
    enum: ['uploaded', 'processing', 'processed', 'reviewed', 'active', 'paused', 'completed', 'cancelled'],
    default: 'uploaded'
  },
  processingLog: [{
    timestamp: {
      type: Date,
      default: Date.now
    },
    stage: String,
    status: {
      type: String,
      enum: ['started', 'completed', 'failed']
    },
    details: String,
    error: String
  }],
  aiExtraction: {
    model: String,
    version: String,
    confidence: Number,
    extractedAt: Date,
    rawOutput: mongoose.Schema.Types.Mixed
  },
  sites: [{
    name: String,
    investigator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    coordinator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    targetEnrollment: Number,
    currentEnrollment: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['pending', 'active', 'paused', 'completed', 'withdrawn'],
      default: 'pending'
    },
    activatedAt: Date
  }],
  randomization: {
    enabled: {
      type: Boolean,
      default: true
    },
    type: {
      type: String,
      enum: ['simple', 'block', 'stratified', 'adaptive'],
      default: 'block'
    },
    blockSize: Number,
    stratificationFactors: [{
      name: String,
      levels: [String]
    }],
    treatmentArms: [{
      name: String,
      ratio: Number,
      description: String
    }],
    seed: Number
  },
  schedule: {
    plannedStartDate: Date,
    plannedEndDate: Date,
    actualStartDate: Date,
    actualEndDate: Date,
    recruitmentStartDate: Date,
    recruitmentEndDate: Date
  },
  compliance: {
    regulatoryApproval: {
      fda: {
        status: {
          type: String,
          enum: ['not_required', 'pending', 'approved', 'denied']
        },
        number: String,
        approvedDate: Date
      },
      irb: {
        status: {
          type: String,
          enum: ['pending', 'approved', 'denied', 'expired']
        },
        number: String,
        approvedDate: Date,
        expirationDate: Date
      }
    },
    gcp: {
      type: Boolean,
      default: true
    }
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  lastModifiedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  tags: [{
    type: String,
    trim: true
  }],
  isArchived: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Indexes for performance
protocolSchema.index({ protocolNumber: 1 });
protocolSchema.index({ sponsor: 1 });
protocolSchema.index({ processingStatus: 1 });
protocolSchema.index({ 'sites.investigator': 1 });
protocolSchema.index({ createdAt: -1 });
protocolSchema.index({ isArchived: 1, processingStatus: 1 });

// Virtual for total enrollment across all sites
protocolSchema.virtual('totalEnrollment').get(function() {
  return this.sites.reduce((total, site) => total + (site.currentEnrollment || 0), 0);
});

// Virtual for enrollment percentage
protocolSchema.virtual('enrollmentPercentage').get(function() {
  if (!this.targetEnrollment) return 0;
  return Math.round((this.totalEnrollment / this.targetEnrollment) * 100);
});

// Virtual for active sites count
protocolSchema.virtual('activeSitesCount').get(function() {
  return this.sites.filter(site => site.status === 'active').length;
});

// Method to add processing log entry
protocolSchema.methods.addProcessingLog = function(stage, status, details, error = null) {
  this.processingLog.push({
    stage,
    status,
    details,
    error
  });
  return this.save();
};

// Method to update processing status
protocolSchema.methods.updateProcessingStatus = function(status, details) {
  this.processingStatus = status;
  this.addProcessingLog('status_change', 'completed', details);
  return this.save();
};

// Method to get criteria by type
protocolSchema.methods.getCriteriaByType = function(type) {
  return type === 'inclusion' ? this.inclusionCriteria : this.exclusionCriteria;
};

// Method to get unreviewed criteria
protocolSchema.methods.getUnreviewedCriteria = function() {
  const inclusion = this.inclusionCriteria.filter(c => !c.reviewed);
  const exclusion = this.exclusionCriteria.filter(c => !c.reviewed);
  return [...inclusion, ...exclusion];
};

module.exports = mongoose.model('Protocol', protocolSchema);