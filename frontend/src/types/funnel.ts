export interface FunnelPatient {
  id: string;
  name: string;
  eligibilityScore: number;
  status: string;
  lastUpdated: string;
}

export interface FunnelStage {
  id: string;
  name: string;
  description: string;
  count: number;
  avgEligibilityScore: number;
  patients: FunnelPatient[];
}

export interface FunnelData {
  stages: FunnelStage[];
  totalPatients: number;
  overallConversionRate: number;
  avgTimeToConsent: number;
  avgEligibilityScore: number;
}

export interface SitePerformance {
  rank: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
}

export interface SiteData {
  id: string;
  name: string;
  coordinator: string;
  funnelData: FunnelData;
  performance: SitePerformance;
}
