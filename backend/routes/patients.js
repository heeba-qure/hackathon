const express = require('express');
const Patient = require('../models/Patient');
const Protocol = require('../models/Protocol');
const { requirePermission } = require('../middleware/auth');

const router = express.Router();

// Get all patients with filtering and pagination
router.get('/', async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      protocolId,
      status,
      search,
      minScore,
      maxScore,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    const query = { isArchived: false };

    // Apply filters
    if (protocolId) {
      query['eligibilityAssessments.protocolId'] = protocolId;
    }

    if (status) {
      query['eligibilityAssessments.status'] = status;
    }

    if (search) {
      query.$or = [
        { firstName: new RegExp(search, 'i') },
        { lastName: new RegExp(search, 'i') },
        { medicalRecordNumber: new RegExp(search, 'i') }
      ];
    }

    // Build aggregation pipeline for complex queries
    const pipeline = [
      { $match: query },
      {
        $lookup: {
          from: 'users',
          localField: 'createdBy',
          foreignField: '_id',
          as: 'createdBy'
        }
      },
      {
        $addFields: {
          // Add latest assessment score for sorting
          latestAssessmentScore: {
            $max: '$eligibilityAssessments.overallScore'
          }
        }
      }
    ];

    // Add score filtering
    if (minScore || maxScore) {
      const scoreMatch = {};
      if (minScore) scoreMatch.$gte = parseInt(minScore);
      if (maxScore) scoreMatch.$lte = parseInt(maxScore);
      pipeline.push({
        $match: { latestAssessmentScore: scoreMatch }
      });
    }

    // Add sorting
    const sortOptions = {};
    sortOptions[sortBy === 'score' ? 'latestAssessmentScore' : sortBy] = sortOrder === 'desc' ? -1 : 1;
    pipeline.push({ $sort: sortOptions });

    // Add pagination
    pipeline.push(
      { $skip: (page - 1) * limit },
      { $limit: parseInt(limit) }
    );

    const patients = await Patient.aggregate(pipeline);
    const total = await Patient.countDocuments(query);

    res.json({
      success: true,
      data: patients,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get patients error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching patients'
    });
  }
});

// Get single patient
router.get('/:id', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id)
      .populate('createdBy', 'firstName lastName')
      .populate('eligibilityAssessments.reviewedBy', 'firstName lastName')
      .populate('studyParticipation.coordinator', 'firstName lastName')
      .populate('studyParticipation.investigator', 'firstName lastName');

    if (!patient) {
      return res.status(404).json({
        success: false,
        error: 'Patient not found'
      });
    }

    res.json({
      success: true,
      data: patient
    });

  } catch (error) {
    console.error('Get patient error:', error);
    res.status(500).json({
      success: false,
      error: 'Error fetching patient'
    });
  }
});

// Run eligibility assessment for a patient against a protocol
router.post('/:id/assess/:protocolId', async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    const protocol = await Protocol.findById(req.params.protocolId);

    if (!patient) {
      return res.status(404).json({
        success: false,
        error: 'Patient not found'
      });
    }

    if (!protocol) {
      return res.status(404).json({
        success: false,
        error: 'Protocol not found'
      });
    }

    // Simulate AI eligibility assessment
    const assessment = await simulateEligibilityAssessment(patient, protocol);

    // Add assessment to patient
    patient.eligibilityAssessments.push(assessment);
    await patient.save();

    res.json({
      success: true,
      message: 'Eligibility assessment completed',
      data: assessment
    });

  } catch (error) {
    console.error('Eligibility assessment error:', error);
    res.status(500).json({
      success: false,
      error: 'Error running eligibility assessment'
    });
  }
});

// Mock eligibility assessment function
async function simulateEligibilityAssessment(patient, protocol) {
  const allCriteria = [...protocol.inclusionCriteria, ...protocol.exclusionCriteria];
  const criteriaAssessment = [];
  let metCount = 0;
  let totalCount = allCriteria.length;

  for (const criterion of allCriteria) {
    let met = false;
    let confidence = 0.8;
    let reasoning = '';
    const missingData = [];

    // Simple rule-based assessment simulation
    switch (criterion.structured?.field) {
      case 'age':
        const age = patient.currentAge;
        if (age !== null) {
          const { operator, value } = criterion.structured;
          if (operator === 'greater_equal' && age >= value) {
            met = true;
            reasoning = `Patient age (${age}) meets requirement (≥${value})`;
          } else if (operator === 'less_equal' && age <= value) {
            met = true;
            reasoning = `Patient age (${age}) meets requirement (≤${value})`;
          } else {
            met = criterion.type === 'exclusion'; // Exclude if doesn't meet inclusion
            reasoning = `Patient age (${age}) does not meet requirement`;
          }
          confidence = 0.95;
        } else {
          missingData.push({
            field: 'dateOfBirth',
            description: 'Date of birth required for age calculation',
            priority: 'high'
          });
          reasoning = 'Age cannot be determined - missing date of birth';
        }
        break;

      case 'gender':
        if (patient.gender && patient.gender !== 'unknown') {
          met = patient.gender === criterion.structured.value;
          reasoning = `Patient gender (${patient.gender}) ${met ? 'matches' : 'does not match'} requirement`;
          confidence = 0.98;
        } else {
          missingData.push({
            field: 'gender',
            description: 'Patient gender information required',
            priority: 'medium'
          });
          reasoning = 'Gender information not available';
        }
        break;

      default:
        // For other criteria, simulate based on probability
        met = Math.random() > 0.3;
        confidence = 0.7 + Math.random() * 0.2;
        reasoning = met ?
          'Criterion appears to be met based on available data' :
          'Criterion may not be met - requires manual review';
    }

    if (criterion.type === 'inclusion' && met) metCount++;
    if (criterion.type === 'exclusion' && !met) metCount++;

    criteriaAssessment.push({
      criterionId: criterion.id,
      type: criterion.type,
      text: criterion.text,
      met,
      confidence,
      reasoning,
      dataSource: 'emr',
      missingData
    });
  }

  const overallScore = Math.round((metCount / totalCount) * 100);
  let status = 'pending';

  if (overallScore >= 90) status = 'eligible';
  else if (overallScore < 50) status = 'ineligible';

  return {
    protocolId: protocol._id,
    overallScore,
    status,
    criteriaAssessment,
    aiReasoning: `Patient scored ${overallScore}% based on ${metCount} of ${totalCount} criteria met. ${status === 'eligible' ? 'Patient appears eligible for the study.' : status === 'ineligible' ? 'Patient appears ineligible for the study.' : 'Manual review required to determine final eligibility.'}`,
    aiModel: 'GPT-4-Medical',
    aiVersion: '1.0',
    screeningDate: new Date()
  };
}

// Batch screening endpoint
router.post('/batch-screen', async (req, res) => {
  try {
    const { protocolId, patientIds } = req.body;

    if (!protocolId || !patientIds || !Array.isArray(patientIds)) {
      return res.status(400).json({
        success: false,
        error: 'Protocol ID and patient IDs array are required'
      });
    }

    const protocol = await Protocol.findById(protocolId);
    if (!protocol) {
      return res.status(404).json({
        success: false,
        error: 'Protocol not found'
      });
    }

    const patients = await Patient.find({
      _id: { $in: patientIds },
      isArchived: false
    });

    const results = [];

    for (const patient of patients) {
      try {
        const assessment = await simulateEligibilityAssessment(patient, protocol);
        patient.eligibilityAssessments.push(assessment);
        await patient.save();

        results.push({
          patientId: patient._id,
          mrn: patient.medicalRecordNumber,
          name: patient.fullName,
          score: assessment.overallScore,
          status: assessment.status,
          success: true
        });
      } catch (error) {
        results.push({
          patientId: patient._id,
          success: false,
          error: error.message
        });
      }
    }

    res.json({
      success: true,
      message: `Batch screening completed for ${results.filter(r => r.success).length} of ${results.length} patients`,
      data: results
    });

  } catch (error) {
    console.error('Batch screening error:', error);
    res.status(500).json({
      success: false,
      error: 'Error running batch screening'
    });
  }
});

module.exports = router;