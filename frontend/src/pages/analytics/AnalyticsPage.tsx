import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Divider,
  LinearProgress,
  Avatar,
  Tabs,
  Tab
} from '@mui/material';
import {
  TrendingUp,
  TrendingDown,
  Speed,
  People,
  AccessTime,
  CheckCircle,
  Timeline,
  Compare
} from '@mui/icons-material';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import FunnelChart from '../../components/UI/FunnelChart';
import HorizontalFunnelChart from '../../components/UI/HorizontalFunnelChart';
import ShadedLineGraph from '../../components/UI/ShadedLineGraph';
import DottedCountryMap from '../../components/UI/DottedCountryMap';
import { api } from '../../services/api';
import { generateFunnelDemoData, generateCountryDemographicsData } from '../../utils/funnelDemo';
import { SiteData } from '../../types/funnel';

const AnalyticsPage: React.FC = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [protocolFilter, setProtocolFilter] = useState('all');
  const [activeTab, setActiveTab] = useState(0);
  const [funnelData, setFunnelData] = useState<SiteData[]>([]);
  const [selectedSite, setSelectedSite] = useState('');
  const [, setLoading] = useState(false);
  const [countryData] = useState(generateCountryDemographicsData());


  const fetchFunnelData = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        timeRange,
        ...(protocolFilter !== 'all' && { protocolId: protocolFilter })
      });
      
      const response = await api.get<any>(`/funnel/data?${params}`);
      const data = Array.isArray(response) ? response : response.data || response;
      setFunnelData(data);
      
      if (data.length > 0 && !selectedSite) {
        setSelectedSite(data[0].id);
      }
    } catch (error) {
      console.error('Error fetching funnel data:', error);
      // Fallback to demo data
      setFunnelData(generateFunnelDemoData());
    } finally {
      setLoading(false);
    }
  }, [timeRange, protocolFilter]); // Removed selectedSite from dependencies

  // Fetch funnel data
  useEffect(() => {
    fetchFunnelData();
  }, [fetchFunnelData]);


  // Mock analytics data
  const kpiData = {
    totalPatients: { value: 1247, change: 12, trend: 'up' },
    avgScreeningTime: { value: 2.5, change: -35, trend: 'down' },
    eligibilityRate: { value: 27.4, change: 8, trend: 'up' },
    aiAccuracy: { value: 94.2, change: 2, trend: 'up' }
  };

  const enrollmentTrends = [
    { week: 'W1', screened: 45, eligible: 12, enrolled: 8 },
    { week: 'W2', screened: 52, eligible: 18, enrolled: 12 },
    { week: 'W3', screened: 38, eligible: 15, enrolled: 9 },
    { week: 'W4', screened: 61, eligible: 22, enrolled: 15 },
    { week: 'W5', screened: 48, eligible: 19, enrolled: 14 },
    { week: 'W6', screened: 55, eligible: 25, enrolled: 18 }
  ];

  const protocolPerformance = [
    { protocol: 'LC-2025-001', enrolled: 45, target: 120, rate: 37.5 },
    { protocol: 'LC-2025-002', enrolled: 28, target: 80, rate: 35.0 },
    { protocol: 'AI-LUNG-003', enrolled: 15, target: 60, rate: 25.0 },
    { protocol: 'NSCLC-2025-01', enrolled: 8, target: 40, rate: 20.0 }
  ];

  const statusDistribution = [
    { name: 'Eligible', value: 342, color: '#28a745' },
    { name: 'Pending Review', value: 156, color: '#ffc107' },
    { name: 'Ineligible', value: 489, color: '#dc3545' },
    { name: 'Not Screened', value: 260, color: '#6c757d' }
  ];

  const aiPerformanceData = [
    { date: '2025-01-01', accuracy: 91.2, confidence: 87.5 },
    { date: '2025-01-07', accuracy: 92.8, confidence: 89.1 },
    { date: '2025-01-14', accuracy: 94.2, confidence: 91.3 },
    { date: '2025-01-21', accuracy: 93.9, confidence: 90.8 },
    { date: '2025-01-28', accuracy: 94.7, confidence: 92.1 }
  ];

  // Sample data for shaded line graph - Patient Enrollment Trends
  const enrollmentTrendData = [
    { month: 'Jan', patients: 45, target: 50 },
    { month: 'Feb', patients: 52, target: 55 },
    { month: 'Mar', patients: 38, target: 60 },
    { month: 'Apr', patients: 61, target: 65 },
    { month: 'May', patients: 48, target: 70 },
    { month: 'Jun', patients: 55, target: 75 },
    { month: 'Jul', patients: 67, target: 80 },
    { month: 'Aug', patients: 72, target: 85 },
    { month: 'Sep', patients: 68, target: 90 },
    { month: 'Oct', patients: 74, target: 95 },
    { month: 'Nov', patients: 79, target: 100 },
    { month: 'Dec', patients: 82, target: 105 }
  ];

  // Sample data for conversion rate trends
  const conversionRateData = [
    { week: 'W1', rate: 18.5 },
    { week: 'W2', rate: 22.3 },
    { week: 'W3', rate: 19.8 },
    { week: 'W4', rate: 25.1 },
    { week: 'W5', rate: 23.7 },
    { week: 'W6', rate: 26.4 },
    { week: 'W7', rate: 24.9 },
    { week: 'W8', rate: 28.2 }
  ];

  const sitePerformance = [
    {
      site: 'Academic Medical Center',
      coordinator: 'Dr. Sarah Mitchell',
      totalPatients: 423,
      eligible: 115,
      enrolled: 67,
      rate: 27.2
    },
    {
      site: 'Regional Cancer Institute',
      coordinator: 'Dr. Michael Chen',
      totalPatients: 356,
      eligible: 89,
      enrolled: 52,
      rate: 25.0
    },
    {
      site: 'University Hospital',
      coordinator: 'Dr. Jennifer Walsh',
      totalPatients: 468,
      eligible: 138,
      enrolled: 79,
      rate: 29.5
    }
  ];

  const getKpiIcon = (metric: string) => {
    switch (metric) {
      case 'patients':
        return <People />;
      case 'time':
        return <AccessTime />;
      case 'rate':
        return <CheckCircle />;
      case 'accuracy':
        return <Speed />;
      default:
        return <TrendingUp />;
    }
  };

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes}min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}min`;
  };

  return (
    <Box>
      {/* Header */}
      <Box display="flex" alignItems="center" justifyContent="space-between" mb={4}>
        <Box>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            Analytics Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Performance metrics and insights for clinical trial recruitment
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Time Range</InputLabel>
            <Select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              label="Time Range"
            >
              <MenuItem value="7d">Last 7 days</MenuItem>
              <MenuItem value="30d">Last 30 days</MenuItem>
              <MenuItem value="90d">Last 90 days</MenuItem>
              <MenuItem value="1y">Last year</MenuItem>
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Protocol</InputLabel>
            <Select
              value={protocolFilter}
              onChange={(e) => setProtocolFilter(e.target.value)}
              label="Protocol"
            >
              <MenuItem value="all">All Protocols</MenuItem>
              <MenuItem value="LC-2025-001">LC-2025-001</MenuItem>
              <MenuItem value="LC-2025-002">LC-2025-002</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={activeTab} onChange={(e, newValue) => setActiveTab(newValue)}>
          <Tab 
            icon={<Timeline />} 
            label="Clinical Trial Funnel" 
            iconPosition="start"
          />
          <Tab 
            icon={<Compare />} 
            label="Performance Analytics" 
            iconPosition="start"
          />
        </Tabs>
      </Box>

      {/* Clinical Trial Funnel View */}
      {activeTab === 0 && (
        <Box>
          {/* Site Selection */}
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Box>
              <Typography variant="h5" fontWeight={600}>
                Clinical Trial Patient Funnel
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Track patient progression through each stage of the clinical trial process
              </Typography>
            </Box>
            <FormControl size="small" sx={{ minWidth: 200 }}>
              <InputLabel>Select Site</InputLabel>
              <Select
                value={selectedSite || funnelData[0]?.id || ''}
                onChange={(e) => setSelectedSite(e.target.value)}
                label="Select Site"
              >
                {funnelData.map((site) => (
                  <MenuItem key={site.id} value={site.id}>
                    {site.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Horizontal Funnel Chart */}
          {funnelData.length > 0 && selectedSite && (
            <HorizontalFunnelChart
              data={funnelData
                .find(site => site.id === selectedSite)?.funnelData.stages.map((stage, index) => {
                  const prevStage = index > 0 ? 
                    funnelData.find(site => site.id === selectedSite)?.funnelData.stages[index - 1] : null;
                  const dropOff = prevStage ? 
                    Math.round(((prevStage.count - stage.count) / prevStage.count) * 100) : undefined;
                  
                  return {
                    id: stage.id,
                    name: stage.name,
                    users: stage.count,
                    dropOff: dropOff,
                    color: '#e3f2fd'
                  };
                }) || []}
              title="Clinical Trial Patient Funnel"
              subtitle="Track patient progression through each stage of the clinical trial process"
            />
          )}

          {/* Patient Progression Trends - Shaded Line Graph */}
          {funnelData.length > 0 && selectedSite && (
            <Box mt={4}>
              <ShadedLineGraph
                data={funnelData
                  .find(site => site.id === selectedSite)?.funnelData.stages.map((stage, index) => ({
                    stage: stage.name,
                    patients: stage.count,
                    conversionRate: index === 0 ? 100 : 
                      Math.round(((stage.count / (funnelData.find(site => site.id === selectedSite)?.funnelData.stages[0]?.count || 1)) * 100) * 100) / 100
                  })) || []}
                xAxisKey="stage"
                yAxisKey="patients"
                title="Patient Progression Through Clinical Trial Stages"
                subtitle="Visual representation of patient flow with conversion rates"
                height={350}
                showArea={true}
                showDots={true}
                strokeColor="#ff9800"
                fillColor="rgba(255, 152, 0, 0.1)"
                strokeWidth={3}
                showGrid={true}
                showReferenceLine={true}
                referenceValue={funnelData.find(site => site.id === selectedSite)?.funnelData.stages[0]?.count || 0}
                referenceLabel="Starting Patients"
                tooltipFormatter={(value, name) => [value, name === 'patients' ? 'Patients' : 'Conversion Rate']}
                yAxisFormatter={(value) => `${value} patients`}
              />
            </Box>
          )}

          {/* Conversion Rate Trends - Shaded Line Graph */}
          {funnelData.length > 0 && selectedSite && (
            <Box mt={4}>
              <ShadedLineGraph
                data={funnelData
                  .find(site => site.id === selectedSite)?.funnelData.stages.map((stage, index) => ({
                    stage: stage.name,
                    conversionRate: index === 0 ? 100 : 
                      Math.round(((stage.count / (funnelData.find(site => site.id === selectedSite)?.funnelData.stages[0]?.count || 1)) * 100) * 100) / 100
                  })) || []}
                xAxisKey="stage"
                yAxisKey="conversionRate"
                title="Conversion Rate Trends Through Clinical Trial Stages"
                subtitle="Percentage of patients remaining at each stage compared to initial screening"
                height={300}
                showArea={true}
                showDots={true}
                strokeColor="#4caf50"
                fillColor="rgba(76, 175, 80, 0.1)"
                strokeWidth={3}
                showGrid={true}
                showReferenceLine={true}
                referenceValue={50}
                referenceLabel="50% Benchmark"
                tooltipFormatter={(value, name) => [`${value}%`, 'Conversion Rate']}
                yAxisFormatter={(value) => `${value}%`}
                domain={[0, 100]}
              />
            </Box>
          )}
        </Box>
      )}

      {/* Performance Analytics View */}
      {activeTab === 1 && (
        <Box>

      {/* KPI Cards */}
      <Box display="flex" gap={3} mb={4} flexWrap="wrap">
        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    Total Patients Screened
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {kpiData.totalPatients.value.toLocaleString()}
                  </Typography>
                  <Box display="flex" alignItems="center" mt={1}>
                    {kpiData.totalPatients.trend === 'up' ? (
                      <TrendingUp fontSize="small" color="success" />
                    ) : (
                      <TrendingDown fontSize="small" color="error" />
                    )}
                    <Typography
                      variant="body2"
                      color={kpiData.totalPatients.trend === 'up' ? 'success.main' : 'error.main'}
                      ml={0.5}
                    >
                      +{kpiData.totalPatients.change}% this month
                    </Typography>
                  </Box>
                </Box>
                <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                  {getKpiIcon('patients')}
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    Avg. Screening Time
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {formatDuration(kpiData.avgScreeningTime.value)}
                  </Typography>
                  <Box display="flex" alignItems="center" mt={1}>
                    <TrendingDown fontSize="small" color="success" />
                    <Typography variant="body2" color="success.main" ml={0.5}>
                      -{kpiData.avgScreeningTime.change}% faster
                    </Typography>
                  </Box>
                </Box>
                <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                  {getKpiIcon('time')}
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    Eligibility Rate
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {kpiData.eligibilityRate.value}%
                  </Typography>
                  <Box display="flex" alignItems="center" mt={1}>
                    <TrendingUp fontSize="small" color="success" />
                    <Typography variant="body2" color="success.main" ml={0.5}>
                      +{kpiData.eligibilityRate.change}% this month
                    </Typography>
                  </Box>
                </Box>
                <Avatar sx={{ bgcolor: 'info.main', width: 56, height: 56 }}>
                  {getKpiIcon('rate')}
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography color="text.secondary" gutterBottom variant="body2">
                    AI Accuracy
                  </Typography>
                  <Typography variant="h4" fontWeight={700}>
                    {kpiData.aiAccuracy.value}%
                  </Typography>
                  <Box display="flex" alignItems="center" mt={1}>
                    <TrendingUp fontSize="small" color="success" />
                    <Typography variant="body2" color="success.main" ml={0.5}>
                      +{kpiData.aiAccuracy.change}% this month
                    </Typography>
                  </Box>
                </Box>
                <Avatar sx={{ bgcolor: 'secondary.main', width: 56, height: 56 }}>
                  {getKpiIcon('accuracy')}
                </Avatar>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Patient Enrollment by Country - Dotted Map */}
      <Box mb={4}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              Patient Enrollment by Country
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              Global patient enrollment distribution across participating countries
            </Typography>
            <DottedCountryMap
              data={countryData}
              height={400}
              width={800}
              showLegend={true}
              onCountryClick={(country) => {
                console.log('Selected country:', country);
                // You can add more functionality here, like showing country details
              }}
            />
          </CardContent>
        </Card>
      </Box>

      <Box display="flex" gap={3} flexWrap="wrap">
        {/* Patient Enrollment Trends - Shaded Line Graph */}
        <Box flex="2" minWidth="600px">
          <ShadedLineGraph
            data={enrollmentTrendData}
            xAxisKey="month"
            yAxisKey="patients"
            title="Patient Enrollment Trends"
            subtitle="Monthly patient enrollment with target comparison"
            height={350}
            showArea={true}
            showDots={true}
            strokeColor="#2E5BA6"
            fillColor="rgba(46, 91, 166, 0.1)"
            strokeWidth={3}
            showGrid={true}
            showReferenceLine={true}
            referenceValue={75}
            referenceLabel="Target"
            tooltipFormatter={(value, name) => [value, name === 'patients' ? 'Enrolled Patients' : 'Target']}
            yAxisFormatter={(value) => `${value} patients`}
          />
        </Box>

        {/* Patient Status Distribution */}
        <Box flex="1" minWidth="400px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Patient Status Distribution
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Current screening status breakdown
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }: any) => `${name} ${((percent as number) * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <List dense>
                {statusDistribution.map((status, index) => (
                  <ListItem key={index} disablePadding>
                    <ListItemIcon>
                      <Box
                        width={16}
                        height={16}
                        bgcolor={status.color}
                        borderRadius="50%"
                      />
                    </ListItemIcon>
                    <ListItemText
                      primary={status.name}
                      secondary={`${status.value} patients`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

        {/* Protocol Performance */}
        <Box flex="1" minWidth="450px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Protocol Performance
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Enrollment progress across active studies
              </Typography>
              <List>
                {protocolPerformance.map((protocol, index) => (
                  <React.Fragment key={protocol.protocol}>
                    <ListItem>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Typography variant="body1" fontWeight={600}>
                              {protocol.protocol}
                            </Typography>
                            <Chip
                              label={`${protocol.rate}%`}
                              size="small"
                              color={protocol.rate >= 30 ? 'success' : protocol.rate >= 20 ? 'warning' : 'error'}
                            />
                          </Box>
                        }
                        secondary={
                          <Box mt={1}>
                            <Box display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                              <Typography variant="body2">
                                {protocol.enrolled} / {protocol.target} enrolled
                              </Typography>
                              <Typography variant="body2">
                                {protocol.rate}%
                              </Typography>
                            </Box>
                            <LinearProgress
                              variant="determinate"
                              value={(protocol.enrolled / protocol.target) * 100}
                              color={protocol.rate >= 30 ? 'success' : protocol.rate >= 20 ? 'warning' : 'error'}
                            />
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < protocolPerformance.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

        {/* Conversion Rate Trends - Shaded Line Graph */}
        <Box flex="1" minWidth="450px">
          <ShadedLineGraph
            data={conversionRateData}
            xAxisKey="week"
            yAxisKey="rate"
            title="Conversion Rate Trends"
            subtitle="Weekly patient conversion rates"
            height={200}
            showArea={true}
            showDots={true}
            strokeColor="#28a745"
            fillColor="rgba(40, 167, 69, 0.1)"
            strokeWidth={3}
            showGrid={true}
            showReferenceLine={true}
            referenceValue={25}
            referenceLabel="Target Rate"
            tooltipFormatter={(value, name) => [`${value}%`, 'Conversion Rate']}
            yAxisFormatter={(value) => `${value}%`}
            domain={[15, 30]}
          />
        </Box>

        {/* AI Performance Trends - Shaded Line Graph */}
        <Box flex="1" minWidth="450px">
          <ShadedLineGraph
            data={aiPerformanceData}
            xAxisKey="date"
            yAxisKey="accuracy"
            title="AI Performance Trends"
            subtitle="AI accuracy and confidence metrics over time"
            height={200}
            showArea={true}
            showDots={true}
            strokeColor="#667eea"
            fillColor="rgba(102, 126, 234, 0.1)"
            strokeWidth={3}
            showGrid={true}
            showReferenceLine={true}
            referenceValue={95}
            referenceLabel="Target Accuracy"
            tooltipFormatter={(value, name) => [`${value}%`, 'AI Accuracy']}
            xAxisFormatter={(value) => new Date(value).toLocaleDateString()}
            yAxisFormatter={(value) => `${value}%`}
            domain={[85, 100]}
          />
        </Box>

        {/* Site Performance */}
        <Box width="100%">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Site Performance Comparison
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Enrollment metrics across participating sites
              </Typography>
              <List>
                {sitePerformance.map((site, index) => (
                  <React.Fragment key={site.site}>
                    <ListItem>
                      <ListItemIcon>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          {site.site.split(' ').map(word => word[0]).join('')}
                        </Avatar>
                      </ListItemIcon>
                      <ListItemText
                        primary={
                          <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Box>
                              <Typography variant="body1" fontWeight={600}>
                                {site.site}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {site.coordinator}
                              </Typography>
                            </Box>
                            <Chip
                              label={`${site.rate}%`}
                              color={site.rate >= 27 ? 'success' : 'warning'}
                            />
                          </Box>
                        }
                        secondary={
                          <Box mt={1}>
                            <Box display="flex" gap={4} flexWrap="wrap">
                              <Box flex="1" minWidth="120px">
                                <Typography variant="body2" color="text.secondary">Total</Typography>
                                <Typography variant="body1" fontWeight={600}>
                                  {site.totalPatients}
                                </Typography>
                              </Box>
                              <Box flex="1" minWidth="120px">
                                <Typography variant="body2" color="text.secondary">Eligible</Typography>
                                <Typography variant="body1" fontWeight={600}>
                                  {site.eligible}
                                </Typography>
                              </Box>
                              <Box flex="1" minWidth="120px">
                                <Typography variant="body2" color="text.secondary">Enrolled</Typography>
                                <Typography variant="body1" fontWeight={600}>
                                  {site.enrolled}
                                </Typography>
                              </Box>
                              <Box flex="1" minWidth="120px">
                                <Typography variant="body2" color="text.secondary">Rate</Typography>
                                <Typography variant="body1" fontWeight={600}>
                                  {site.rate}%
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        }
                      />
                    </ListItem>
                    {index < sitePerformance.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>
        </Box>
      )}
    </Box>
  );
};

export default AnalyticsPage;