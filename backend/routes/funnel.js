const express = require('express');
const router = express.Router();
const Patient = require('../models/Patient');
const Protocol = require('../models/Protocol');
const User = require('../models/User');

// Get funnel data for all sites or specific site
router.get('/data', async (req, res) => {
  try {
    const { siteId, protocolId, timeRange = '30d' } = req.query;
    
    // Calculate date range
    const now = new Date();
    const daysBack = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    const startDate = new Date(now.getTime() - (daysBack * 24 * 60 * 60 * 1000));

    // Get all sites
    const sites = await User.distinct('site', { 
      role: { $in: ['site_coordinator', 'principal_investigator'] },
      isActive: true 
    });

    const siteData = [];

    for (const site of sites) {
      if (siteId && site !== siteId) continue;

      // Get patients for this site
      const sitePatients = await Patient.find({
        'studyParticipation.site': site,
        'studyParticipation.enrollmentDate': { $gte: startDate }
      }).populate('studyParticipation.coordinator studyParticipation.investigator');

      // Calculate funnel stages
      const funnelStages = await calculateFunnelStages(sitePatients, site, protocolId);
      
      // Calculate overall metrics
      const totalPatients = sitePatients.length;
      const overallConversionRate = funnelStages.length > 0 ? 
        ((funnelStages[funnelStages.length - 1].count / funnelStages[0].count) * 100) : 0;
      
      const avgTimeToConsent = await calculateAvgTimeToConsent(sitePatients);
      const avgEligibilityScore = await calculateAvgEligibilityScore(sitePatients);

      // Get site coordinator
      const coordinator = await User.findOne({ 
        site: site, 
        role: 'site_coordinator' 
      });

      siteData.push({
        id: site,
        name: site,
        coordinator: coordinator ? `${coordinator.firstName} ${coordinator.lastName}` : 'Unknown',
        funnelData: {
          stages: funnelStages,
          totalPatients,
          overallConversionRate: Math.round(overallConversionRate * 10) / 10,
          avgTimeToConsent: Math.round(avgTimeToConsent),
          avgEligibilityScore: Math.round(avgEligibilityScore * 10) / 10
        },
        performance: {
          rank: 1, // Will be calculated after all sites are processed
          trend: 'stable',
          change: 0
        }
      });
    }

    // Calculate performance rankings
    siteData.sort((a, b) => b.funnelData.overallConversionRate - a.funnelData.overallConversionRate);
    siteData.forEach((site, index) => {
      site.performance.rank = index + 1;
    });

    res.json(siteData);
  } catch (error) {
    console.error('Error fetching funnel data:', error);
    res.status(500).json({ error: 'Failed to fetch funnel data' });
  }
});

// Calculate funnel stages for a site
async function calculateFunnelStages(patients, site, protocolId) {
  const stages = [
    {
      id: 'early-detected',
      name: 'Early Detected Lung Cancer',
      description: 'Patients with early-stage lung cancer detected',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    },
    {
      id: 'eligible',
      name: 'Patients Eligible for Clinical Trial',
      description: 'Patients who meet basic eligibility criteria',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    },
    {
      id: 'consent',
      name: 'Consent from Patient',
      description: 'Patients who have provided informed consent',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    },
    {
      id: 'criteria',
      name: 'Inclusion/Exclusion Criteria Check',
      description: 'Patients who have passed detailed criteria assessment',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    },
    {
      id: 'doctor-approved',
      name: 'Doctor Approved Patients',
      description: 'Patients approved by the treating physician',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    },
    {
      id: 'sent-to-pi',
      name: 'Sent to Principal Investigator',
      description: 'Patients referred to the principal investigator',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    },
    {
      id: 'cro',
      name: 'CRO',
      description: 'Patients processed by the CRO',
      count: 0,
      avgEligibilityScore: 0,
      patients: []
    }
  ];

  // Filter patients by protocol if specified
  let filteredPatients = patients;
  if (protocolId) {
    filteredPatients = patients.filter(patient => 
      patient.studyParticipation.some(participation => 
        participation.protocolId.toString() === protocolId
      )
    );
  }

  // Calculate stage counts and patient details
  for (const patient of filteredPatients) {
    const participation = patient.studyParticipation.find(p => p.site === site);
    if (!participation) continue;

    const eligibilityScore = calculateEligibilityScore(patient, participation);
    const patientInfo = {
      id: patient._id.toString(),
      name: `${patient.firstName} ${patient.lastName}`,
      eligibilityScore,
      status: participation.status,
      lastUpdated: participation.enrollmentDate ? 
        new Date(participation.enrollmentDate).toLocaleDateString() : 'N/A'
    };

    // Stage 1: Early Detected Lung Cancer (all patients with lung cancer)
    if (hasLungCancer(patient)) {
      stages[0].count++;
      stages[0].patients.push(patientInfo);
    }

    // Stage 2: Eligible for Clinical Trial
    if (participation.status === 'screened' || 
        participation.status === 'eligible' || 
        participation.status === 'consented' ||
        participation.status === 'randomized' ||
        participation.status === 'active' ||
        participation.status === 'completed') {
      stages[1].count++;
      stages[1].patients.push(patientInfo);
    }

    // Stage 3: Consent from Patient
    if (participation.status === 'consented' ||
        participation.status === 'randomized' ||
        participation.status === 'active' ||
        participation.status === 'completed') {
      stages[2].count++;
      stages[2].patients.push(patientInfo);
    }

    // Stage 4: Inclusion/Exclusion Criteria Check
    if (participation.status === 'eligible' ||
        participation.status === 'consented' ||
        participation.status === 'randomized' ||
        participation.status === 'active' ||
        participation.status === 'completed') {
      stages[3].count++;
      stages[3].patients.push(patientInfo);
    }

    // Stage 5: Doctor Approved
    if (participation.status === 'consented' ||
        participation.status === 'randomized' ||
        participation.status === 'active' ||
        participation.status === 'completed') {
      stages[4].count++;
      stages[4].patients.push(patientInfo);
    }

    // Stage 6: Sent to PI
    if (participation.status === 'randomized' ||
        participation.status === 'active' ||
        participation.status === 'completed') {
      stages[5].count++;
      stages[5].patients.push(patientInfo);
    }

    // Stage 7: CRO
    if (participation.status === 'active' ||
        participation.status === 'completed') {
      stages[6].count++;
      stages[6].patients.push(patientInfo);
    }
  }

  // Calculate average eligibility scores for each stage
  stages.forEach(stage => {
    if (stage.patients.length > 0) {
      stage.avgEligibilityScore = stage.patients.reduce((sum, p) => sum + p.eligibilityScore, 0) / stage.patients.length;
    }
  });

  return stages;
}

// Calculate eligibility score for a patient
function calculateEligibilityScore(patient, participation) {
  let score = 0;
  let totalCriteria = 0;

  // Age criteria (0-100 points)
  const age = new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear();
  if (age >= 18 && age <= 75) {
    score += 100;
  } else if (age > 75 && age <= 80) {
    score += 80;
  } else if (age > 80) {
    score += 60;
  }
  totalCriteria += 100;

  // Gender criteria (0-50 points)
  if (patient.gender === 'male' || patient.gender === 'female') {
    score += 50;
  }
  totalCriteria += 50;

  // Medical history criteria (0-100 points)
  if (patient.medicalHistory && patient.medicalHistory.length > 0) {
    const hasLungCondition = patient.medicalHistory.some(condition => 
      condition.toLowerCase().includes('lung') || 
      condition.toLowerCase().includes('pulmonary')
    );
    if (hasLungCondition) {
      score += 100;
    } else {
      score += 50;
    }
  } else {
    score += 30;
  }
  totalCriteria += 100;

  // Performance status (0-100 points)
  if (patient.performanceStatus) {
    if (patient.performanceStatus <= 1) {
      score += 100;
    } else if (patient.performanceStatus <= 2) {
      score += 80;
    } else {
      score += 50;
    }
  } else {
    score += 60;
  }
  totalCriteria += 100;

  // Lab values (0-100 points)
  if (patient.labValues && patient.labValues.length > 0) {
    const recentLabs = patient.labValues.filter(lab => 
      new Date(lab.date) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    );
    if (recentLabs.length > 0) {
      score += 100;
    } else {
      score += 70;
    }
  } else {
    score += 50;
  }
  totalCriteria += 100;

  // Study participation status (0-100 points)
  const statusScores = {
    'screened': 20,
    'eligible': 40,
    'consented': 60,
    'randomized': 80,
    'active': 90,
    'completed': 100
  };
  score += statusScores[participation.status] || 0;
  totalCriteria += 100;

  return totalCriteria > 0 ? (score / totalCriteria) * 100 : 0;
}

// Check if patient has lung cancer
function hasLungCancer(patient) {
  if (!patient.medicalHistory) return false;
  
  const lungCancerTerms = [
    'lung cancer', 'lung carcinoma', 'pulmonary cancer', 'pulmonary carcinoma',
    'nsclc', 'sclc', 'adenocarcinoma', 'squamous cell', 'small cell'
  ];
  
  return patient.medicalHistory.some(condition => 
    lungCancerTerms.some(term => 
      condition.toLowerCase().includes(term)
    )
  );
}

// Calculate average time to consent
async function calculateAvgTimeToConsent(patients) {
  const consentTimes = [];
  
  for (const patient of patients) {
    const participation = patient.studyParticipation.find(p => p.status === 'consented');
    if (participation && participation.enrollmentDate) {
      const screeningDate = new Date(participation.enrollmentDate);
      const consentDate = new Date(participation.enrollmentDate);
      const timeDiff = consentDate.getTime() - screeningDate.getTime();
      const daysDiff = timeDiff / (1000 * 3600 * 24);
      consentTimes.push(daysDiff);
    }
  }
  
  return consentTimes.length > 0 ? 
    consentTimes.reduce((sum, time) => sum + time, 0) / consentTimes.length : 0;
}

// Calculate average eligibility score
async function calculateAvgEligibilityScore(patients) {
  let totalScore = 0;
  let patientCount = 0;
  
  for (const patient of patients) {
    for (const participation of patient.studyParticipation) {
      const score = calculateEligibilityScore(patient, participation);
      totalScore += score;
      patientCount++;
    }
  }
  
  return patientCount > 0 ? totalScore / patientCount : 0;
}

// Get detailed patient data for a specific stage
router.get('/stage/:stageId/patients', async (req, res) => {
  try {
    const { stageId } = req.params;
    const { siteId, protocolId, limit = 50, offset = 0 } = req.query;

    const patients = await Patient.find({
      'studyParticipation.site': siteId
    })
    .populate('studyParticipation.coordinator studyParticipation.investigator')
    .limit(parseInt(limit))
    .skip(parseInt(offset));

    // Filter patients based on stage
    const stagePatients = patients.filter(patient => {
      const participation = patient.studyParticipation.find(p => p.site === siteId);
      if (!participation) return false;

      switch (stageId) {
        case 'early-detected':
          return hasLungCancer(patient);
        case 'eligible':
          return ['screened', 'eligible', 'consented', 'randomized', 'active', 'completed'].includes(participation.status);
        case 'consent':
          return ['consented', 'randomized', 'active', 'completed'].includes(participation.status);
        case 'criteria':
          return ['eligible', 'consented', 'randomized', 'active', 'completed'].includes(participation.status);
        case 'doctor-approved':
          return ['consented', 'randomized', 'active', 'completed'].includes(participation.status);
        case 'sent-to-pi':
          return ['randomized', 'active', 'completed'].includes(participation.status);
        case 'cro':
          return ['active', 'completed'].includes(participation.status);
        default:
          return false;
      }
    });

    const patientData = stagePatients.map(patient => {
      const participation = patient.studyParticipation.find(p => p.site === siteId);
      return {
        id: patient._id,
        name: `${patient.firstName} ${patient.lastName}`,
        medicalRecordNumber: patient.medicalRecordNumber,
        eligibilityScore: calculateEligibilityScore(patient, participation),
        status: participation.status,
        enrollmentDate: participation.enrollmentDate,
        coordinator: participation.coordinator ? 
          `${participation.coordinator.firstName} ${participation.coordinator.lastName}` : 'N/A',
        investigator: participation.investigator ? 
          `${participation.investigator.firstName} ${participation.investigator.lastName}` : 'N/A'
      };
    });

    res.json({
      patients: patientData,
      total: patientData.length,
      stage: stageId
    });
  } catch (error) {
    console.error('Error fetching stage patients:', error);
    res.status(500).json({ error: 'Failed to fetch stage patients' });
  }
});

module.exports = router;
