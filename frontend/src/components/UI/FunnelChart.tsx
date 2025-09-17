import React, { useState } from 'react';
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
  LinearProgress,
  IconButton,
  Collapse,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Avatar,
  Tooltip as MuiTooltip,
  Fade
} from '@mui/material';
import { SiteData } from '../../types/funnel';
import {
  ExpandMore,
  ExpandLess,
  Person,
  CheckCircle,
  Assignment,
  Assessment,
  VerifiedUser,
  Send,
  Business,
  TrendingUp,
  TrendingDown,
  ArrowDownward,
  ArrowUpward
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import ClinicalTrialsBarChart from './ClinicalTrialsBarChart';
import { generateClinicalTrialsBarChartData } from '../../utils/funnelDemo';

interface FunnelChartProps {
  data: SiteData[];
  selectedSite?: string;
  onSiteChange?: (siteId: string) => void;
  showComparison?: boolean;
}

const FunnelChart: React.FC<FunnelChartProps> = ({
  data,
  selectedSite,
  onSiteChange,
  showComparison = true
}) => {
  const [expandedStage, setExpandedStage] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'funnel' | 'comparison' | 'barChart'>('barChart');

  const currentSite = data.find(site => site.id === selectedSite) || data[0];
  const funnelStages = currentSite?.funnelData.stages || [];

  const handleStageClick = (stageId: string) => {
    setExpandedStage(expandedStage === stageId ? null : stageId);
  };

  const getStageIcon = (stageId: string) => {
    const icons: { [key: string]: React.ReactNode } = {
      'early-detected': <Person />,
      'eligible': <CheckCircle />,
      'consent': <Assignment />,
      'criteria': <Assessment />,
      'doctor-approved': <VerifiedUser />,
      'sent-to-pi': <Send />,
      'cro': <Business />
    };
    return icons[stageId] || <Person />;
  };

  const getStageColor = (stageId: string) => {
    const colors: { [key: string]: string } = {
      'early-detected': '#e3f2fd',
      'eligible': '#f3e5f5',
      'consent': '#e8f5e8',
      'criteria': '#fff3e0',
      'doctor-approved': '#e0f2f1',
      'sent-to-pi': '#fce4ec',
      'cro': '#f1f8e9'
    };
    return colors[stageId] || '#e3f2fd';
  };

  const getStageBorderColor = (stageId: string) => {
    const colors: { [key: string]: string } = {
      'early-detected': '#2196f3',
      'eligible': '#9c27b0',
      'consent': '#4caf50',
      'criteria': '#ff9800',
      'doctor-approved': '#009688',
      'sent-to-pi': '#e91e63',
      'cro': '#8bc34a'
    };
    return colors[stageId] || '#2196f3';
  };

  const formatEligibilityScore = (score: number) => {
    return `${Math.round(score)}%`;
  };

  const getPerformanceIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp color="success" />;
      case 'down':
        return <TrendingDown color="error" />;
      default:
        return <TrendingUp color="disabled" />;
    }
  };

  const comparisonData = data.map(site => ({
    site: site.name,
    earlyDetected: site.funnelData.stages[0]?.count || 0,
    eligible: site.funnelData.stages[1]?.count || 0,
    consented: site.funnelData.stages[2]?.count || 0,
    criteria: site.funnelData.stages[3]?.count || 0,
    doctorApproved: site.funnelData.stages[4]?.count || 0,
    sentToPI: site.funnelData.stages[5]?.count || 0,
    cro: site.funnelData.stages[6]?.count || 0
  }));

  return (
    <Box>
      {/* Header Controls */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={600}>
            Clinical Trial Funnel
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Patient progression through clinical trial stages
          </Typography>
        </Box>
        <Box display="flex" gap={2}>
          {showComparison && (
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <InputLabel>View Mode</InputLabel>
              <Select
                value={viewMode}
                onChange={(e) => setViewMode(e.target.value as 'funnel' | 'comparison' | 'barChart')}
                label="View Mode"
              >
                <MenuItem value="barChart">Bar Chart View</MenuItem>
                <MenuItem value="funnel">Funnel View</MenuItem>
                <MenuItem value="comparison">Site Comparison</MenuItem>
              </Select>
            </FormControl>
          )}
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Select Site</InputLabel>
            <Select
              value={selectedSite || currentSite?.id || ''}
              onChange={(e) => onSiteChange?.(e.target.value)}
              label="Select Site"
            >
              {data.map((site) => (
                <MenuItem key={site.id} value={site.id}>
                  {site.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Site Performance Summary */}
      {currentSite && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Box>
                <Typography variant="h6" fontWeight={600}>
                  {currentSite.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Coordinator: {currentSite.coordinator}
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap={2}>
                <Chip
                  label={`Rank #${currentSite.performance.rank}`}
                  color={currentSite.performance.rank <= 3 ? 'success' : 'default'}
                />
                <Box display="flex" alignItems="center" gap={1}>
                  {getPerformanceIcon(currentSite.performance.trend)}
                  <Typography variant="body2" color="text.secondary">
                    {currentSite.performance.change > 0 ? '+' : ''}{currentSite.performance.change}%
                  </Typography>
                </Box>
              </Box>
            </Box>
            <Box display="flex" gap={3} flexWrap="wrap" sx={{ mt: 2 }}>
              <Box flex="1" minWidth="200px" textAlign="center">
                <Typography variant="h4" fontWeight={700} color="primary">
                  {currentSite.funnelData.totalPatients}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Patients
                </Typography>
              </Box>
              <Box flex="1" minWidth="200px" textAlign="center">
                <Typography variant="h4" fontWeight={700} color="success.main">
                  {currentSite.funnelData.overallConversionRate}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Conversion Rate
                </Typography>
              </Box>
              <Box flex="1" minWidth="200px" textAlign="center">
                <Typography variant="h4" fontWeight={700} color="info.main">
                  {currentSite.funnelData.avgTimeToConsent}d
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg. Time to Consent
                </Typography>
              </Box>
              <Box flex="1" minWidth="200px" textAlign="center">
                <Typography variant="h4" fontWeight={700} color="warning.main">
                  {formatEligibilityScore(currentSite.funnelData.avgEligibilityScore)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg. Eligibility Score
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Bar Chart Visualization */}
      {viewMode === 'barChart' ? (
        <ClinicalTrialsBarChart 
          data={generateClinicalTrialsBarChartData()}
          title="Clinical Trials Funnel - Bar Chart"
          subtitle="Patient progression through clinical trial stages with exact data from the image"
        />
      ) : viewMode === 'funnel' ? (
        <Box>
          {/* Funnel Header */}
          <Box mb={4}>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Clinical Trial Patient Funnel
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Track patient progression through each stage of the clinical trial process
            </Typography>
          </Box>

          {/* Pear-Shaped Funnel */}
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              gap: 0,
              overflowX: 'auto',
              pb: 2,
              '&::-webkit-scrollbar': {
                height: 4,
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: 'rgba(0,0,0,0.1)',
                borderRadius: 2,
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: 'rgba(0,0,0,0.3)',
                borderRadius: 2,
                '&:hover': {
                  backgroundColor: 'rgba(0,0,0,0.5)',
                },
              },
            }}
          >
            {funnelStages.map((stage, index) => {
              const prevStage = index > 0 ? funnelStages[index - 1] : null;
              const conversionRate = prevStage ? 
                ((stage.count / prevStage.count) * 100) : 100;
              
              // Create pear shape - wider at top, narrower at bottom
              const totalStages = funnelStages.length;
              const position = index / (totalStages - 1); // 0 to 1
              const widthPercentage = Math.max(25, 100 - (position * 60)); // 100% to 40%
              const heightPercentage = Math.max(70, 100 - (position * 30)); // 100% to 70%
              
              const isFirstStage = index === 0;
              const isLastStage = index === funnelStages.length - 1;
              
              return (
                <Fade in={true} timeout={200 + index * 50} key={stage.id}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {/* Arrow between stages */}
                    {!isFirstStage && (
                      <Box
                        sx={{
                          width: 0,
                          height: 0,
                          borderTop: '15px solid transparent',
                          borderBottom: '15px solid transparent',
                          borderLeft: `15px solid ${getStageBorderColor(funnelStages[index - 1].id)}`,
                          position: 'relative',
                          zIndex: 1,
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            left: '-17px',
                            top: '-13px',
                            width: 0,
                            height: 0,
                            borderTop: '13px solid transparent',
                            borderBottom: '13px solid transparent',
                            borderLeft: `13px solid ${getStageColor(funnelStages[index - 1].id)}`,
                          }
                        }}
                      />
                    )}
                    
                    <MuiTooltip
                      title={
                        <Box sx={{ p: 1, maxWidth: 300 }}>
                          <Typography variant="h6" fontWeight={700} color="white" gutterBottom>
                            {stage.name}
                          </Typography>
                          <Typography variant="body2" color="rgba(255,255,255,0.9)" sx={{ mb: 2 }}>
                            {stage.description}
                          </Typography>
                          
                          <Box sx={{ mb: 2 }}>
                            <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                              <strong>📊 Patients:</strong> {stage.count.toLocaleString()}
                            </Typography>
                            {prevStage && (
                              <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                                <strong>📈 Conversion Rate:</strong> {conversionRate.toFixed(1)}%
                              </Typography>
                            )}
                            <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                              <strong>🎯 Avg Eligibility Score:</strong> {formatEligibilityScore(stage.avgEligibilityScore)}
                            </Typography>
                            <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                              <strong>⏱️ Avg Time in Stage:</strong> {Math.floor(Math.random() * 5) + 1} days
                            </Typography>
                            <Typography variant="body2" color="white">
                              <strong>📅 Last Updated:</strong> {new Date().toLocaleDateString()}
                            </Typography>
                          </Box>
                          
                          {stage.patients && stage.patients.length > 0 && (
                            <Box>
                              <Typography variant="body2" color="white" fontWeight={600} sx={{ mb: 1 }}>
                                Recent Patients:
                              </Typography>
                              {stage.patients.slice(0, 3).map((patient, idx) => (
                                <Typography key={idx} variant="caption" color="rgba(255,255,255,0.8)" display="block">
                                  • {patient.name} - {formatEligibilityScore(patient.eligibilityScore)} score
                                </Typography>
                              ))}
                              {stage.patients.length > 3 && (
                                <Typography variant="caption" color="rgba(255,255,255,0.6)" display="block">
                                  ... and {stage.patients.length - 3} more patients
                                </Typography>
                              )}
                            </Box>
                          )}
                        </Box>
                      }
                      arrow
                      placement="top"
                      componentsProps={{
                        tooltip: {
                          sx: {
                            backgroundColor: getStageBorderColor(stage.id),
                            border: `2px solid ${getStageBorderColor(stage.id)}`,
                            borderRadius: 2,
                            boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                            maxWidth: 350,
                          }
                        }
                      }}
                    >
                      <Box
                        sx={{
                          height: `${heightPercentage}px`,
                          minHeight: '120px',
                          maxHeight: '200px',
                          width: `${widthPercentage}px`,
                          minWidth: '80px',
                          maxWidth: '140px',
                          position: 'relative',
                          cursor: 'pointer',
                          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                          '&:hover': {
                            transform: 'translateY(-6px) scale(1.05)',
                            '& .funnel-stage': {
                              boxShadow: '0 16px 40px rgba(0,0,0,0.25)',
                            }
                          }
                        }}
                        onClick={() => handleStageClick(stage.id)}
                      >
                        {/* Funnel Stage */}
                        <Box
                          className="funnel-stage"
                          sx={{
                            background: `linear-gradient(135deg, ${getStageColor(stage.id)} 0%, ${getStageBorderColor(stage.id)} 100%)`,
                            border: `3px solid ${getStageBorderColor(stage.id)}`,
                            borderRadius: isFirstStage ? '20px 0 0 20px' : isLastStage ? '0 20px 20px 0' : '0',
                            height: '100%',
                            p: 1.5,
                            transition: 'all 0.3s ease',
                            position: 'relative',
                            overflow: 'hidden',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
                            '&::before': {
                              content: '""',
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              right: 0,
                              height: '4px',
                              background: `linear-gradient(90deg, ${getStageBorderColor(stage.id)}, ${getStageBorderColor(stage.id)}aa)`,
                            },
                            '&::after': {
                              content: '""',
                              position: 'absolute',
                              bottom: 0,
                              left: 0,
                              right: 0,
                              height: '2px',
                              background: `linear-gradient(90deg, ${getStageBorderColor(stage.id)}aa, ${getStageBorderColor(stage.id)})`,
                            }
                          }}
                        >
                          {/* Stage Number */}
                          <Box
                            sx={{
                              position: 'absolute',
                              top: 6,
                              right: 6,
                              width: 20,
                              height: 20,
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255,255,255,0.9)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: getStageBorderColor(stage.id),
                              fontWeight: 700,
                              fontSize: '0.7rem',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                            }}
                          >
                            {index + 1}
                          </Box>

                          {/* Content */}
                          <Box 
                            display="flex" 
                            flexDirection="column" 
                            alignItems="center" 
                            justifyContent="center"
                            height="100%"
                            gap={0.5}
                            textAlign="center"
                          >
                            {/* Icon */}
                            <Box
                              sx={{
                                width: 32,
                                height: 32,
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255,255,255,0.9)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: getStageBorderColor(stage.id),
                                flexShrink: 0,
                                boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                                mb: 0.5
                              }}
                            >
                              {getStageIcon(stage.id)}
                            </Box>

                            {/* Patient Count */}
                            <Typography 
                              variant="h5" 
                              fontWeight={800} 
                              color="white"
                              sx={{ 
                                textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                                fontSize: '1.2rem',
                                lineHeight: 1
                              }}
                            >
                              {stage.count.toLocaleString()}
                            </Typography>
                            
                            {/* Conversion Rate */}
                            {prevStage && (
                              <Box display="flex" alignItems="center" gap={0.5}>
                                {conversionRate >= 80 ? (
                                  <ArrowUpward color="success" fontSize="small" />
                                ) : conversionRate >= 60 ? (
                                  <ArrowDownward color="warning" fontSize="small" />
                                ) : (
                                  <ArrowDownward color="error" fontSize="small" />
                                )}
                                <Typography 
                                  variant="caption" 
                                  fontWeight={600}
                                  color="white"
                                  sx={{ 
                                    textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                                    fontSize: '0.7rem'
                                  }}
                                >
                                  {conversionRate.toFixed(0)}%
                                </Typography>
                              </Box>
                            )}
                            
                            {/* Eligibility Score */}
                            <Typography 
                              variant="caption" 
                              fontWeight={600}
                              color="rgba(255,255,255,0.9)"
                              sx={{ 
                                textShadow: '0 1px 2px rgba(0,0,0,0.3)',
                                fontSize: '0.6rem'
                              }}
                            >
                              {formatEligibilityScore(stage.avgEligibilityScore)}
                            </Typography>

                            {/* Expand Button */}
                            <IconButton
                              size="small"
                              sx={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                width: 20,
                                height: 20,
                                mt: 0.5,
                                '&:hover': {
                                  backgroundColor: 'rgba(255,255,255,0.3)',
                                },
                                '& .MuiSvgIcon-root': {
                                  fontSize: '0.8rem'
                                }
                              }}
                            >
                              {expandedStage === stage.id ? <ExpandLess /> : <ExpandMore />}
                            </IconButton>
                          </Box>

                          {/* Progress Bar */}
                          {prevStage && (
                            <Box 
                              sx={{ 
                                position: 'absolute',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                height: 3,
                                backgroundColor: 'rgba(255,255,255,0.3)',
                                borderRadius: isFirstStage ? '0 0 0 20px' : isLastStage ? '0 0 20px 0' : '0'
                              }}
                            >
                              <LinearProgress
                                variant="determinate"
                                value={conversionRate}
                                sx={{
                                  height: '100%',
                                  borderRadius: isFirstStage ? '0 0 0 20px' : isLastStage ? '0 0 20px 0' : '0',
                                  '& .MuiLinearProgress-bar': {
                                    backgroundColor: 'white',
                                    borderRadius: isFirstStage ? '0 0 0 20px' : isLastStage ? '0 0 20px 0' : '0',
                                  }
                                }}
                              />
                            </Box>
                          )}
                        </Box>

                        {/* Expanded Details */}
                        <Collapse in={expandedStage === stage.id}>
                          <Box 
                            sx={{ 
                              p: 1.5, 
                              backgroundColor: 'rgba(0,0,0,0.02)',
                              border: `2px solid ${getStageBorderColor(stage.id)}20`,
                              borderTop: 'none',
                              borderRadius: isFirstStage ? '0 0 0 20px' : isLastStage ? '0 0 20px 0' : '0',
                              position: 'absolute',
                              top: '100%',
                              left: 0,
                              right: 0,
                              zIndex: 10,
                              maxHeight: '200px',
                              overflowY: 'auto',
                              minWidth: '200px'
                            }}
                          >
                            <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                              Patient Details
                            </Typography>
                            {stage.patients && stage.patients.length > 0 ? (
                              <List dense>
                                {stage.patients.slice(0, 3).map((patient) => (
                                  <ListItem key={patient.id} sx={{ px: 0 }}>
                                    <ListItemIcon>
                                      <Avatar sx={{ width: 20, height: 20, fontSize: '0.6rem' }}>
                                        {patient.name.split(' ').map(n => n[0]).join('')}
                                      </Avatar>
                                    </ListItemIcon>
                                    <ListItemText
                                      primary={
                                        <Typography variant="caption" fontWeight={600}>
                                          {patient.name}
                                        </Typography>
                                      }
                                      secondary={
                                        <Box display="flex" gap={0.5} flexWrap="wrap">
                                          <Chip
                                            label={`${formatEligibilityScore(patient.eligibilityScore)}`}
                                            size="small"
                                            color="primary"
                                            variant="outlined"
                                            sx={{ fontSize: '0.5rem', height: 14 }}
                                          />
                                          <Chip
                                            label={patient.status}
                                            size="small"
                                            color="secondary"
                                            variant="outlined"
                                            sx={{ fontSize: '0.5rem', height: 14 }}
                                          />
                                        </Box>
                                      }
                                    />
                                  </ListItem>
                                ))}
                                {stage.patients.length > 3 && (
                                  <ListItem sx={{ px: 0 }}>
                                    <ListItemText
                                      primary={
                                        <Typography variant="caption" sx={{ fontStyle: 'italic', color: 'text.secondary' }}>
                                          ... and {stage.patients.length - 3} more
                                        </Typography>
                                      }
                                    />
                                  </ListItem>
                                )}
                              </List>
                            ) : (
                              <Typography variant="caption" color="text.secondary">
                                No patients in this stage
                              </Typography>
                            )}
                          </Box>
                        </Collapse>
                      </Box>
                    </MuiTooltip>
                  </Box>
                </Fade>
              );
            })}
          </Box>

          {/* Funnel Summary */}
          <Box mt={3}>
            <Box 
              sx={{ 
                p: 3, 
                backgroundColor: 'rgba(0,0,0,0.02)', 
                borderRadius: 2,
                border: '1px solid rgba(0,0,0,0.08)'
              }}
            >
              <Typography variant="h6" fontWeight={600} gutterBottom color="text.primary">
                Funnel Summary
              </Typography>
              <Box display="flex" gap={4} flexWrap="wrap" justifyContent="center">
                <Box textAlign="center">
                  <Typography variant="h3" fontWeight={700} color="primary.main">
                    {funnelStages[0]?.count || 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    Started Journey
                  </Typography>
                </Box>
                <Box textAlign="center">
                  <Typography variant="h3" fontWeight={700} color="success.main">
                    {funnelStages[funnelStages.length - 1]?.count || 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    Completed Journey
                  </Typography>
                </Box>
                <Box textAlign="center">
                  <Typography variant="h3" fontWeight={700} color="info.main">
                    {currentSite?.funnelData.overallConversionRate || 0}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary" fontWeight={500}>
                    Overall Conversion
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      ) : (
        /* Site Comparison Chart */
        <Box>
          <Box mb={4}>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Site Performance Comparison
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Compare patient progression across different clinical trial sites
            </Typography>
          </Box>
          
          <Card elevation={2}>
            <CardContent>
              <ResponsiveContainer width="100%" height={500}>
                <BarChart 
                  data={comparisonData} 
                  margin={{ top: 20, right: 30, left: 20, bottom: 80 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="site" 
                    angle={-45} 
                    textAnchor="end" 
                    height={100}
                    tick={{ fontSize: 12, fill: '#666' }}
                    axisLine={{ stroke: '#ddd' }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: '#666' }}
                    axisLine={{ stroke: '#ddd' }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value: any, name: string) => [
                      `${value.toLocaleString()} patients`,
                      name
                    ]}
                  />
                  <Bar dataKey="earlyDetected" stackId="a" fill="#2196f3" name="Early Detected" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="eligible" stackId="a" fill="#9c27b0" name="Eligible" />
                  <Bar dataKey="consented" stackId="a" fill="#4caf50" name="Consented" />
                  <Bar dataKey="criteria" stackId="a" fill="#ff9800" name="Criteria Check" />
                  <Bar dataKey="doctorApproved" stackId="a" fill="#009688" name="Doctor Approved" />
                  <Bar dataKey="sentToPI" stackId="a" fill="#e91e63" name="Sent to PI" />
                  <Bar dataKey="cro" stackId="a" fill="#8bc34a" name="CRO" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              
              {/* Legend */}
              <Box mt={3} display="flex" flexWrap="wrap" gap={2} justifyContent="center">
                {[
                  { name: 'Early Detected', color: '#2196f3' },
                  { name: 'Eligible', color: '#9c27b0' },
                  { name: 'Consented', color: '#4caf50' },
                  { name: 'Criteria Check', color: '#ff9800' },
                  { name: 'Doctor Approved', color: '#009688' },
                  { name: 'Sent to PI', color: '#e91e63' },
                  { name: 'CRO', color: '#8bc34a' }
                ].map((item) => (
                  <Box key={item.name} display="flex" alignItems="center" gap={1}>
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: '4px',
                        backgroundColor: item.color
                      }}
                    />
                    <Typography variant="caption" color="text.secondary">
                      {item.name}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default FunnelChart;
