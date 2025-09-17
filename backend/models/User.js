const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  firstName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  role: {
    type: String,
    enum: ['site_coordinator', 'principal_investigator', 'cro_director', 'admin'],
    required: true,
    default: 'site_coordinator'
  },
  organization: {
    type: String,
    required: true,
    trim: true
  },
  site: {
    type: String,
    trim: true
  },
  licenseNumber: {
    type: String,
    sparse: true // Only required for certain roles
  },
  phoneNumber: {
    type: String,
    trim: true
  },
  department: {
    type: String,
    trim: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date
  },
  permissions: [{
    type: String,
    enum: [
      'view_protocols',
      'create_protocols',
      'edit_protocols',
      'delete_protocols',
      'view_patients',
      'edit_patients',
      'randomize_patients',
      'view_analytics',
      'export_data',
      'manage_users',
      'system_admin'
    ]
  }],
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light'
    },
    notifications: {
      email: { type: Boolean, default: true },
      push: { type: Boolean, default: true },
      sms: { type: Boolean, default: false }
    },
    dashboard: {
      defaultView: {
        type: String,
        enum: ['patients', 'protocols', 'analytics'],
        default: 'patients'
      }
    }
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  emailVerificationToken: String,
  emailVerified: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for performance
userSchema.index({ email: 1 });
userSchema.index({ organization: 1, role: 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Get user's full name
userSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Get user role display name
userSchema.virtual('roleDisplay').get(function() {
  const roleMap = {
    'site_coordinator': 'Site Coordinator',
    'principal_investigator': 'Principal Investigator',
    'cro_director': 'CRO Director',
    'admin': 'System Administrator'
  };
  return roleMap[this.role] || this.role;
});

// Remove password from JSON output
userSchema.methods.toJSON = function() {
  const user = this.toObject();
  delete user.password;
  delete user.resetPasswordToken;
  delete user.resetPasswordExpire;
  delete user.emailVerificationToken;
  return user;
};

module.exports = mongoose.model('User', userSchema);