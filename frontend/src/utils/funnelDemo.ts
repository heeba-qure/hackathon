import { SiteData } from '../types/funnel';

// Demo data for country demographics
export const generateCountryDemographicsData = () => {
  return [
    { name: 'United States', value: 1247, color: '#1E40AF' },
    { name: 'United Kingdom', value: 892, color: '#3B82F6' },
    { name: 'Canada', value: 634, color: '#3B82F6' },
    { name: 'Germany', value: 521, color: '#3B82F6' },
    { name: 'France', value: 456, color: '#60A5FA' },
    { name: 'Italy', value: 389, color: '#60A5FA' },
    { name: 'Spain', value: 312, color: '#60A5FA' },
    { name: 'Brazil', value: 267, color: '#60A5FA' },
    { name: 'India', value: 234, color: '#60A5FA' },
    { name: 'China', value: 198, color: '#60A5FA' },
    { name: 'Japan', value: 156, color: '#60A5FA' },
    { name: 'Australia', value: 134, color: '#60A5FA' },
    { name: 'South Korea', value: 98, color: '#60A5FA' },
    { name: 'Netherlands', value: 87, color: '#60A5FA' },
    { name: 'Sweden', value: 76, color: '#60A5FA' },
    { name: 'Norway', value: 65, color: '#60A5FA' },
    { name: 'Denmark', value: 54, color: '#60A5FA' },
    { name: 'Finland', value: 43, color: '#60A5FA' },
    { name: 'Switzerland', value: 38, color: '#60A5FA' },
    { name: 'Austria', value: 32, color: '#60A5FA' }
  ];
};

// Demo data generator for funnel visualization
export const generateFunnelDemoData = (): SiteData[] => {
  const sites = [
    'Academic Medical Center',
    'Regional Cancer Institute', 
    'University Hospital',
    'Community Health Center',
    'Metropolitan Medical Center'
  ];

  const coordinators = [
    'Dr. Sarah Mitchell',
    'Dr. Michael Chen', 
    'Dr. Jennifer Walsh',
    'Dr. Robert Johnson',
    'Dr. Lisa Anderson'
  ];

  const generateRandomPatients = (count: number, baseScore: number = 80) => {
    return Array.from({ length: Math.min(count, 5) }, (_, i) => ({
      id: `patient-${i + 1}`,
      name: `Patient ${i + 1}`,
      eligibilityScore: Math.round(baseScore + (Math.random() - 0.5) * 20),
      status: 'screened',
      lastUpdated: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()
    }));
  };

  return sites.map((site, index) => {
    const baseCount = 100 + Math.random() * 200;
    const conversionRate = 0.2 + Math.random() * 0.3;
    
    const stages = [
      {
        id: 'early-detected',
        name: 'Early Detected Lung Cancer',
        description: 'Patients with early-stage lung cancer detected',
        count: Math.round(baseCount),
        avgEligibilityScore: 80 + Math.random() * 10,
        patients: generateRandomPatients(Math.round(baseCount), 80)
      },
      {
        id: 'eligible',
        name: 'Potential Eligible Subjects for Clinical Trial',
        description: 'Patients who meet basic eligibility criteria',
        count: Math.round(baseCount * 0.8),
        avgEligibilityScore: 85 + Math.random() * 10,
        patients: []
      },
      {
        id: 'consent',
        name: 'Consent from Patient',
        description: 'Patients who have provided informed consent',
        count: Math.round(baseCount * 0.6),
        avgEligibilityScore: 88 + Math.random() * 8,
        patients: []
      },
      {
        id: 'criteria',
        name: 'Inclusion/Exclusion Criteria Check',
        description: 'Patients who have passed detailed criteria assessment',
        count: Math.round(baseCount * 0.5),
        avgEligibilityScore: 90 + Math.random() * 8,
        patients: []
      },
      {
        id: 'doctor-approved',
        name: 'Doctor Approved Patients',
        description: 'Patients approved by the treating physician',
        count: Math.round(baseCount * 0.4),
        avgEligibilityScore: 92 + Math.random() * 6,
        patients: []
      },
      {
        id: 'sent-to-pi',
        name: 'Sent to Principal Investigator',
        description: 'Patients referred to the principal investigator',
        count: Math.round(baseCount * 0.3),
        avgEligibilityScore: 94 + Math.random() * 4,
        patients: []
      },
      {
        id: 'cro',
        name: 'CRO (Contract Research Organization)',
        description: 'Patients processed by the CRO',
        count: Math.round(baseCount * conversionRate),
        avgEligibilityScore: 95 + Math.random() * 3,
        patients: []
      }
    ];

    return {
      id: `site-${index + 1}`,
      name: site,
      coordinator: coordinators[index],
      funnelData: {
        stages,
        totalPatients: Math.round(baseCount),
        overallConversionRate: Math.round(conversionRate * 100 * 10) / 10,
        avgTimeToConsent: Math.round(5 + Math.random() * 10),
        avgEligibilityScore: Math.round((85 + Math.random() * 10) * 10) / 10
      },
      performance: {
        rank: index + 1,
        trend: Math.random() > 0.5 ? 'up' : 'down',
        change: Math.round((Math.random() - 0.5) * 20)
      }
    };
  });
};

// Clinical trials bar chart data based on the image
export const generateClinicalTrialsBarChartData = () => {
  return [
    {
      stage: 'Early Detected Lung Cancer',
      count: 186,
      percentageDrop: 0,
      cumulativePercentage: 100.00,
      color: 'rgba(255, 183, 77, 0.9)'
    },
    {
      stage: 'Potential Eligible Subjects for Clinical Trial',
      count: 149,
      percentageDrop: 20,
      cumulativePercentage: 80.11,
      color: 'rgba(255, 152, 0, 0.9)'
    },
    {
      stage: 'Consent from Patient',
      count: 112,
      percentageDrop: 25,
      cumulativePercentage: 60.22,
      color: 'rgba(255, 111, 0, 0.9)'
    },
    {
      stage: 'Inclusion/Exclusion Criteria Check',
      count: 93,
      percentageDrop: 17,
      cumulativePercentage: 50.00,
      color: 'rgba(230, 81, 0, 0.9)'
    },
    {
      stage: 'Doctor Approved Patients',
      count: 75,
      percentageDrop: 19,
      cumulativePercentage: 40.32,
      color: 'rgba(191, 54, 12, 0.9)'
    },
    {
      stage: 'Sent to Principal Investigator',
      count: 56,
      percentageDrop: 25,
      cumulativePercentage: 30.11,
      color: 'rgba(159, 43, 10, 0.9)'
    },
    {
      stage: 'CRO (Contract Research Organization)',
      count: 53,
      percentageDrop: 5,
      cumulativePercentage: 28.49,
      color: 'rgba(134, 32, 8, 0.9)'
    }
  ];
};
