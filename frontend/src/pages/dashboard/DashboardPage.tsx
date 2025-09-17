import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  LinearProgress,
  List,
  ListItem,
  Button,
  IconButton,
  Tabs,
  Tab,
  Select,
  MenuItem,
  FormControl
} from '@mui/material';
import {
  TrendingUp,
  ArrowForward,
  TrendingDown
} from '@mui/icons-material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import DottedCountryMap from '../../components/UI/DottedCountryMap';

const DashboardPage: React.FC = () => {
  const [demographicsTab, setDemographicsTab] = useState(0);
  const [timeRange, setTimeRange] = useState('3M');

  // Mock chart data
  const enrollmentData = [
    { month: 'Jan', enrolled: 12, target: 20 },
    { month: 'Feb', enrolled: 18, target: 20 },
    { month: 'Mar', enrolled: 15, target: 20 },
    { month: 'Apr', enrolled: 22, target: 20 },
    { month: 'May', enrolled: 28, target: 20 },
    { month: 'Jun', enrolled: 25, target: 20 }
  ];

  const screeningData = [
    { week: 'W1', screenings: 45 },
    { week: 'W2', screenings: 52 },
    { week: 'W3', screenings: 38 },
    { week: 'W4', screenings: 61 }
  ];


  // Patient demographics data
  const demographicsData = {
    countries: [
      { name: 'United States', value: 1247 },
      { name: 'United Kingdom', value: 892 },
      { name: 'Canada', value: 634 },
      { name: 'Germany', value: 521 },
      { name: 'France', value: 456 },
      { name: 'Australia', value: 389 },
      { name: 'Japan', value: 312 },
      { name: 'Brazil', value: 298 },
      { name: 'China', value: 245 },
      { name: 'India', value: 189 },
      { name: 'Italy', value: 167 },
      { name: 'Spain', value: 143 },
      { name: 'Netherlands', value: 98 },
      { name: 'Sweden', value: 87 },
      { name: 'Norway', value: 76 },
      { name: 'Denmark', value: 65 },
      { name: 'South Korea', value: 54 },
      { name: 'Mexico', value: 43 },
      { name: 'Argentina', value: 38 },
      { name: 'South Africa', value: 32 }
    ],
    ageGroups: [
      { name: '18-30', value: 234 },
      { name: '31-45', value: 456 },
      { name: '46-60', value: 389 },
      { name: '60+', value: 168 }
    ],
    gender: [
      { name: 'Male', value: 687 },
      { name: 'Female', value: 560 }
    ]
  };

  // Protocol segmentation data
  const segmentationData = [
    { name: 'Phase I', value: 45, percentage: 35, color: '#9C5CDB' },
    { name: 'Phase II', value: 38, percentage: 30, color: '#FF7869' },
    { name: 'Phase III', value: 28, percentage: 22, color: '#98AED9' },
    { name: 'Phase IV', value: 17, percentage: 13, color: '#EBB0ED' }
  ];

  // Trial performance metrics data
  const trialMetrics = {
    avgScreeningTime: { value: '2h 15m', change: '+8.2%', target: '1h 30m', progress: 75 },
    enrollmentRate: { value: '78.5%', change: '+5.1%' },
    protocolCompliance: { value: '94.2%', change: '+2.3%', target: '95%', progress: 94 }
  };



  return (
    <Box>
      {/* Header */}
      <Box mb={4}>
        <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Dashboard Overview
          </Typography>
          <Button variant="outlined" size="small">
            Customize Widget
          </Button>
        </Box>
        <Typography variant="body1" color="text.secondary">
          Real-time overview of patient screening, protocol management, and enrollment metrics
        </Typography>
      </Box>

      {/* Key Metrics Cards */}
      <Box display="flex" gap={3} mb={4} flexWrap="wrap">
        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography color="text.secondary" variant="body2">
                  Total Patients
                </Typography>
                <FormControl size="small" sx={{ minWidth: 60 }}>
                  <Select
                    value="3M"
                    displayEmpty
                    sx={{ fontSize: '0.75rem' }}
                  >
                    <MenuItem value="1D">1D</MenuItem>
                    <MenuItem value="1W">1W</MenuItem>
                    <MenuItem value="1M">1M</MenuItem>
                    <MenuItem value="3M">3M</MenuItem>
                    <MenuItem value="6M">6M</MenuItem>
                    <MenuItem value="1Y">1Y</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Typography variant="h4" fontWeight={700} mb={2}>
                1,247
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box display="flex" alignItems="center">
                  <TrendingUp fontSize="small" color="success" />
                  <Typography variant="body2" color="success.main" ml={0.5}>
                    156 (+14.3%)
                  </Typography>
                </Box>
                <IconButton size="small">
                  <ArrowForward fontSize="small" />
                </IconButton>
              </Box>
              <Box height="60px">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={enrollmentData}>
                    <Line
                      type="monotone"
                      dataKey="enrolled"
                      stroke="#9C5CDB"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography color="text.secondary" variant="body2">
                  Eligible Patients
                </Typography>
                <FormControl size="small" sx={{ minWidth: 60 }}>
                  <Select
                    value="1M"
                    displayEmpty
                    sx={{ fontSize: '0.75rem' }}
                  >
                    <MenuItem value="1D">1D</MenuItem>
                    <MenuItem value="1W">1W</MenuItem>
                    <MenuItem value="1M">1M</MenuItem>
                    <MenuItem value="3M">3M</MenuItem>
                    <MenuItem value="6M">6M</MenuItem>
                    <MenuItem value="1Y">1Y</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Typography variant="h4" fontWeight={700} mb={2}>
                342
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box display="flex" alignItems="center">
                  <TrendingUp fontSize="small" color="success" />
                  <Typography variant="body2" color="success.main" ml={0.5}>
                    28 (+8.9%)
                  </Typography>
                </Box>
                <IconButton size="small">
                  <ArrowForward fontSize="small" />
                </IconButton>
              </Box>
              <Box height="60px">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={enrollmentData}>
                    <Line
                      type="monotone"
                      dataKey="enrolled"
                      stroke="#FF7869"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography color="text.secondary" variant="body2">
                  Active Protocols
                </Typography>
                <FormControl size="small" sx={{ minWidth: 60 }}>
                  <Select
                    value="1W"
                    displayEmpty
                    sx={{ fontSize: '0.75rem' }}
                  >
                    <MenuItem value="1D">1D</MenuItem>
                    <MenuItem value="1W">1W</MenuItem>
                    <MenuItem value="1M">1M</MenuItem>
                    <MenuItem value="3M">3M</MenuItem>
                    <MenuItem value="6M">6M</MenuItem>
                    <MenuItem value="1Y">1Y</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Typography variant="h4" fontWeight={700} mb={2}>
                5
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box display="flex" alignItems="center">
                  <TrendingDown fontSize="small" color="error" />
                  <Typography variant="body2" color="error.main" ml={0.5}>
                    1 (-16.7%)
                  </Typography>
                </Box>
                <IconButton size="small">
                  <ArrowForward fontSize="small" />
                </IconButton>
              </Box>
              <Box height="60px">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={enrollmentData}>
                    <Line
                      type="monotone"
                      dataKey="enrolled"
                      stroke="#f44336"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>

        <Box flex="1 1 280px" minWidth="280px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Typography color="text.secondary" variant="body2">
                  AI Screenings
                </Typography>
                <FormControl size="small" sx={{ minWidth: 60 }}>
                  <Select
                    value="3M"
                    displayEmpty
                    sx={{ fontSize: '0.75rem' }}
                  >
                    <MenuItem value="1D">1D</MenuItem>
                    <MenuItem value="1W">1W</MenuItem>
                    <MenuItem value="1M">1M</MenuItem>
                    <MenuItem value="3M">3M</MenuItem>
                    <MenuItem value="6M">6M</MenuItem>
                    <MenuItem value="1Y">1Y</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              <Typography variant="h4" fontWeight={700} mb={2}>
                89
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                <Box display="flex" alignItems="center">
                  <TrendingUp fontSize="small" color="success" />
                  <Typography variant="body2" color="success.main" ml={0.5}>
                    12 (+15.6%)
                  </Typography>
                </Box>
                <IconButton size="small">
                  <ArrowForward fontSize="small" />
                </IconButton>
              </Box>
              <Box height="60px">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={enrollmentData}>
                    <Line
                      type="monotone"
                      dataKey="enrolled"
                      stroke="#98AED9"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Box display="flex" gap={3} flexWrap="wrap">
        {/* Enrollment Chart */}
        <Box flex="2" minWidth="600px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Enrollment Progress
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Monthly enrollment vs. target across active protocols
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={enrollmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="enrolled" fill="#2E5BA6" name="Enrolled" />
                  <Bar dataKey="target" fill="#e0e7ff" name="Target" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>



        {/* Weekly Screenings */}
        <Box flex="1" minWidth="450px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                AI Screening Activity
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Weekly patient screenings processed by AI
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={screeningData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="screenings"
                    stroke="#2E5BA6"
                    strokeWidth={3}
                    dot={{ fill: '#2E5BA6', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Demographics and Segmentation Section */}
      <Box display="flex" gap={3} mb={4} flexWrap="wrap">
        {/* Patient Demographics */}
        <Box flex="1" minWidth="600px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={600}>
                  Patient Demographics
                </Typography>
                <FormControl size="small" sx={{ minWidth: 120 }}>
                  <Select
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="1D">1D</MenuItem>
                    <MenuItem value="1W">1W</MenuItem>
                    <MenuItem value="1M">1M</MenuItem>
                    <MenuItem value="3M">3M</MenuItem>
                    <MenuItem value="6M">6M</MenuItem>
                    <MenuItem value="1Y">1Y</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              
              <Tabs
                value={demographicsTab}
                onChange={(e, newValue) => setDemographicsTab(newValue)}
                sx={{ mb: 3 }}
              >
                <Tab label="Country" />
                <Tab label="Age Group" />
                <Tab label="Gender" />
              </Tabs>

              <Box mb={3} minHeight="300px">
                <DottedCountryMap 
                  data={demographicsData.countries}
                  onCountryClick={(country) => {
                    console.log('Selected country:', country);
                    // You can add more functionality here, like filtering or showing details
                  }}
                  height={300}
                  width={600}
                  showLegend={true}
                />
              </Box>

              <Box>
                <Typography variant="subtitle2" fontWeight={600} mb={2}>
                  Top Countries
                </Typography>
                <List disablePadding>
                  {demographicsData.countries.slice(0, 4).map((country, index) => (
                    <ListItem key={country.name} disablePadding sx={{ py: 0.5 }}>
                      <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                        <Typography variant="body2">
                          {country.name}
                        </Typography>
                        <Typography variant="body2" fontWeight={600}>
                          {country.value.toLocaleString()}
                        </Typography>
                      </Box>
                    </ListItem>
                  ))}
                </List>
                <Button
                  endIcon={<ArrowForward />}
                  size="small"
                  sx={{ mt: 2 }}
                >
                  See More Details
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Protocol Segmentation */}
        <Box flex="1" minWidth="400px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Protocol Segmentation
              </Typography>
              <Box display="flex" alignItems="center" justifyContent="center" mb={3}>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={segmentationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {segmentationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => value.toLocaleString()} />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box textAlign="center" mb={3}>
                <Typography variant="h4" fontWeight={700} sx={{ color: '#9C5CDB' }}>
                  Total 128
                </Typography>
              </Box>
              <Box>
                {segmentationData.map((segment, index) => (
                  <Box key={segment.name} display="flex" alignItems="center" justifyContent="space-between" mb={1}>
                    <Box display="flex" alignItems="center">
                      <Box
                        width={12}
                        height={12}
                        borderRadius="50%"
                        bgcolor={segment.color}
                        mr={1}
                      />
                      <Typography variant="body2">
                        {segment.name}
                      </Typography>
                    </Box>
                    <Box textAlign="right">
                      <Typography variant="body2" fontWeight={600}>
                        {segment.value.toLocaleString()}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {segment.percentage}%
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Trial Performance Metrics Section */}
      <Box display="flex" gap={3} flexWrap="wrap">
        {/* Avg. Screening Time */}
        <Box flex="1" minWidth="300px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Avg. Screening Time
              </Typography>
              <Typography variant="h4" fontWeight={700} mb={1}>
                {trialMetrics.avgScreeningTime.value}
              </Typography>
              <Box display="flex" alignItems="center" mb={2}>
                <TrendingUp fontSize="small" color="success" />
                <Typography variant="body2" color="success.main" ml={0.5}>
                  {trialMetrics.avgScreeningTime.change} from last month
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Target {trialMetrics.avgScreeningTime.target}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={trialMetrics.avgScreeningTime.progress}
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(135deg, #9C5CDB 0%, #FF7869 100%)'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Box>

        {/* Enrollment Rate */}
        <Box flex="1" minWidth="300px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Enrollment Rate
              </Typography>
              <Typography variant="h4" fontWeight={700} mb={1}>
                {trialMetrics.enrollmentRate.value}
              </Typography>
              <Box display="flex" alignItems="center" mb={2}>
                <TrendingUp fontSize="small" color="success" />
                <Typography variant="body2" color="success.main" ml={0.5}>
                  {trialMetrics.enrollmentRate.change} from last month
                </Typography>
              </Box>
              <ResponsiveContainer width="100%" height={100}>
                <BarChart data={screeningData}>
                  <Bar dataKey="screenings" fill="#9C5CDB" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        {/* Protocol Compliance */}
        <Box flex="1" minWidth="300px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Protocol Compliance
              </Typography>
              <Typography variant="h4" fontWeight={700} mb={1}>
                {trialMetrics.protocolCompliance.value}
              </Typography>
              <Box display="flex" alignItems="center" mb={2}>
                <TrendingUp fontSize="small" color="success" />
                <Typography variant="body2" color="success.main" ml={0.5}>
                  {trialMetrics.protocolCompliance.change} from last week
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" mb={1}>
                Target {trialMetrics.protocolCompliance.target}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={trialMetrics.protocolCompliance.progress}
                sx={{ 
                  height: 8, 
                  borderRadius: 4,
                  '& .MuiLinearProgress-bar': {
                    background: 'linear-gradient(135deg, #98AED9 0%, #9C5CDB 100%)'
                  }
                }}
              />
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
};

export default DashboardPage;