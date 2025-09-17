const express = require('express');
const multer = require('multer');
const path = require('path');
const { body, validationResult } = require('express-validator');
const Protocol = require('../models/Protocol');
const { requirePermission } = require('../middleware/auth');
const mongoose = require('mongoose');

const router = express.Router();

// In-memory storage for demo mode when MongoDB is not available
let inMemoryProtocols = [];
let nextProtocolId = 1;

// Helper function to check if MongoDB is connected
const isMongoConnected = () => {
  return mongoose.connection.readyState === 1;
};

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/protocols');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB limit as per PRD
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype) ||
      file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only PDF and Word documents are allowed'));
  }
});

// Get all protocols
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      sponsor,
      phase,
      search
    } = req.query;

    if (isMongoConnected()) {
      // Use MongoDB
      const query = { isArchived: false };

      // Add filters
      if (status) query.processingStatus = status;
      if (sponsor) query.sponsor = new RegExp(sponsor, 'i');
      if (phase) query.phase = phase;
      if (search) {
        query.$or = [
          { title: new RegExp(search, 'i') },
          { protocolNumber: new RegExp(search, 'i') },
          { indication: new RegExp(search, 'i') }
        ];
      }

      const protocols = await Protocol.find(query)
        .populate('createdBy', 'firstName lastName')
        .populate('sites.investigator', 'firstName lastName')
        .populate('sites.coordinator', 'firstName lastName')
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit);

      const total = await Protocol.countDocuments(query);

      res.json({
        success: true,
        data: protocols,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } else {
      // Use in-memory storage
      let filteredProtocols = [...inMemoryProtocols];

      // Apply filters
      if (status) {
        filteredProtocols = filteredProtocols.filter(p => p.processingStatus === status);
      }
      if (sponsor) {
        filteredProtocols = filteredProtocols.filter(p => 
          p.sponsor.toLowerCase().includes(sponsor.toLowerCase())
        );
      }
      if (phase) {
        filteredProtocols = filteredProtocols.filter(p => p.phase === phase);
      }
      if (search) {
        const searchLower = search.toLowerCase();
        filteredProtocols = filteredProtocols.filter(p => 
          p.title.toLowerCase().includes(searchLower) ||
          p.protocolNumber.toLowerCase().includes(searchLower) ||
          p.indication.toLowerCase().includes(searchLower)
        );
      }

      // Sort by creation date (newest first)
      filteredProtocols.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      // Pagination
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + parseInt(limit);
      const paginatedProtocols = filteredProtocols.slice(startIndex, endIndex);

      res.json({
        success: true,
        data: paginatedProtocols,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: filteredProtocols.length,
          pages: Math.ceil(filteredProtocols.length / limit)
        }
      });
    }

  } catch (error) {
    console.error('Get protocols error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching protocols'
    });
  }
});

// Upload and create new protocol
router.post('/upload', upload.single('protocol'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'Protocol document is required'
      });
    }

    const protocolData = {
      title: `Uploaded Protocol - ${req.file.originalname}`,
      protocolNumber: `TEMP-${Date.now()}`, // Will be updated after processing
      sponsor: 'TBD',
      phase: 'II',
      indication: 'TBD',
      targetEnrollment: 0,
      studyType: 'interventional',
      design: 'randomized',
      primaryEndpoint: 'TBD',
      originalDocument: {
        filename: req.file.filename,
        originalname: req.file.originalname,
        mimetype: req.file.mimetype,
        size: req.file.size,
        path: req.file.path
      },
      processingStatus: 'uploaded',
      createdBy: '507f1f77bcf86cd799439011', // Mock user ID
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    let protocol;

    if (isMongoConnected()) {
      // Use MongoDB
      protocol = new Protocol(protocolData);
      await protocol.save();
    } else {
      // Use in-memory storage
      protocol = {
        _id: nextProtocolId.toString(),
        ...protocolData
      };
      nextProtocolId++;
      inMemoryProtocols.push(protocol);
    }

    // In a real implementation, this would trigger the AI processing
    setTimeout(() => {
      // Mock AI processing completion
      simulateAIProcessing(protocol._id);
    }, 1000);

    res.status(201).json({
      success: true,
      message: 'Protocol uploaded successfully. AI processing started.',
      data: protocol
    });

  } catch (error) {
    console.error('Protocol upload error:', error);
    res.status(500).json({
      success: false,
      error: 'Error uploading protocol'
    });
  }
});

// Mock AI processing function
async function simulateAIProcessing(protocolId) {
  try {
    let protocol;
    
    if (isMongoConnected()) {
      protocol = await Protocol.findById(protocolId);
    } else {
      protocol = inMemoryProtocols.find(p => p._id === protocolId);
    }
    
    if (!protocol) return;

    // Simulate processing stages
    if (isMongoConnected()) {
      await protocol.addProcessingLog('text_extraction', 'started', 'Extracting text from document');
    }
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (isMongoConnected()) {
      await protocol.addProcessingLog('text_extraction', 'completed', 'Text extracted successfully');
      await protocol.addProcessingLog('criteria_extraction', 'started', 'Extracting inclusion/exclusion criteria');
    }
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Mock extracted criteria
    const mockInclusionCriteria = [
      {
        id: 'inc_001',
        type: 'inclusion',
        category: 'demographics',
        text: 'Age ≥ 18 years',
        structured: {
          field: 'age',
          operator: 'greater_equal',
          value: 18,
          unit: 'years'
        },
        priority: 'high',
        aiConfidence: 0.95,
        reviewed: false
      },
      {
        id: 'inc_002',
        type: 'inclusion',
        category: 'medical_history',
        text: 'Histologically confirmed non-small cell lung cancer',
        structured: {
          field: 'diagnosis_primary_description',
          operator: 'contains',
          value: 'non-small cell lung cancer'
        },
        priority: 'high',
        aiConfidence: 0.92,
        reviewed: false
      }
    ];

    const mockExclusionCriteria = [
      {
        id: 'exc_001',
        type: 'exclusion',
        category: 'medical_history',
        text: 'Pregnant or breastfeeding women',
        structured: {
          field: 'pregnancy_status',
          operator: 'not_equals',
          value: 'pregnant'
        },
        priority: 'high',
        aiConfidence: 0.98,
        reviewed: false
      }
    ];

    // Update protocol with extracted data
    protocol.title = 'Phase II Study of Lung Cancer Treatment';
    protocol.protocolNumber = 'LC-2025-001';
    protocol.sponsor = 'Academic Medical Center';
    protocol.indication = 'Non-Small Cell Lung Cancer';
    protocol.targetEnrollment = 120;
    protocol.primaryEndpoint = 'Overall Response Rate';
    protocol.inclusionCriteria = mockInclusionCriteria;
    protocol.exclusionCriteria = mockExclusionCriteria;
    protocol.processingStatus = 'processed';
    protocol.aiExtraction = {
      model: 'GPT-4-Medical',
      version: '1.0',
      confidence: 0.94,
      extractedAt: new Date()
    };

    if (isMongoConnected()) {
      await protocol.addProcessingLog('criteria_extraction', 'completed', 'Criteria extracted successfully');
      await protocol.save();
    } else {
      // Update in-memory protocol
      const index = inMemoryProtocols.findIndex(p => p._id === protocolId);
      if (index !== -1) {
        inMemoryProtocols[index] = { ...protocol, updatedAt: new Date().toISOString() };
      }
    }

  } catch (error) {
    console.error('AI processing simulation error:', error);
  }
}

// Get single protocol
router.get('/:id', async (req, res) => {
  try {
    const protocol = await Protocol.findById(req.params.id)
      .populate('createdBy', 'firstName lastName')
      .populate('sites.investigator', 'firstName lastName')
      .populate('sites.coordinator', 'firstName lastName');

    if (!protocol) {
      return res.status(404).json({
        success: false,
        error: 'Protocol not found'
      });
    }

    res.json({
      success: true,
      data: protocol
    });

  } catch (error) {
    console.error('Get protocol error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching protocol'
    });
  }
});

// Update protocol criteria
router.put('/:id/criteria', async (req, res) => {
  try {
    const { inclusionCriteria, exclusionCriteria } = req.body;

    const protocol = await Protocol.findById(req.params.id);
    if (!protocol) {
      return res.status(404).json({
        success: false,
        error: 'Protocol not found'
      });
    }

    if (inclusionCriteria) protocol.inclusionCriteria = inclusionCriteria;
    if (exclusionCriteria) protocol.exclusionCriteria = exclusionCriteria;

    protocol.lastModifiedBy = '507f1f77bcf86cd799439011'; // Mock user ID
    await protocol.save();

    res.json({
      success: true,
      message: 'Protocol criteria updated successfully',
      data: protocol
    });

  } catch (error) {
    console.error('Update protocol criteria error:', error);
    res.status(500).json({
      success: false,
      error: 'Error updating protocol criteria'
    });
  }
});

module.exports = router;