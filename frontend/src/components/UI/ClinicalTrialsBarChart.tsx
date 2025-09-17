import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Tooltip as MuiTooltip
} from '@mui/material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

interface ClinicalTrialsBarChartProps {
  data: Array<{
    stage: string;
    count: number;
    percentageDrop?: number;
    cumulativePercentage: number;
    color: string;
  }>;
  title?: string;
  subtitle?: string;
}

const ClinicalTrialsBarChart: React.FC<ClinicalTrialsBarChartProps> = ({
  data,
  title = "Clinical Trials Funnel - Bar Chart",
  subtitle = "Patient progression through clinical trial stages"
}) => {
  const maxCount = Math.max(...data.map(stage => stage.count));

  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <Box
          sx={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: 2,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            maxWidth: 300
          }}
        >
          <Typography variant="h6" fontWeight={700} color="text.primary" gutterBottom>
            {label}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Stage {data.stageIndex + 1} of {data.totalStages}
          </Typography>
          
          <Box sx={{ mb: 1 }}>
            <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
              <strong>👥 Patients:</strong> {formatNumber(data.count)}
            </Typography>
            {data.percentageDrop && (
              <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
                <strong>📉 Drop from Previous:</strong> {data.percentageDrop}%
              </Typography>
            )}
            <Typography variant="body2" color="text.primary" sx={{ mb: 0.5 }}>
              <strong>📊 Cumulative:</strong> {data.cumulativePercentage.toFixed(2)}%
            </Typography>
          </Box>
        </Box>
      );
    }
    return null;
  };

  const chartData = data.map((stage, index) => ({
    ...stage,
    stageIndex: index,
    totalStages: data.length,
    width: (stage.count / maxCount) * 100
  }));

  return (
    <Card elevation={2}>
      <CardContent>
        {/* Header */}
        <Box mb={4}>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            {title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        {/* Bar Chart */}
        <Box sx={{ height: 400, mb: 3 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="horizontal"
              margin={{ top: 20, right: 30, left: 100, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                type="number"
                domain={[0, 'dataMax']}
                tick={{ fontSize: 12, fill: '#666' }}
                axisLine={{ stroke: '#ddd' }}
                tickFormatter={(value) => formatNumber(value)}
              />
              <YAxis 
                type="category"
                dataKey="stage"
                tick={{ fontSize: 12, fill: '#666' }}
                axisLine={{ stroke: '#ddd' }}
                width={90}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="count" 
                radius={[0, 4, 4, 0]}
                strokeWidth={2}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Box>

        {/* Stage Details */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 2,
            mb: 3
          }}
        >
          {data.map((stage, index) => (
            <MuiTooltip
              key={stage.stage}
              title={
                <Box sx={{ p: 1 }}>
                  <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                    <strong>Stage {index + 1}:</strong> {stage.stage}
                  </Typography>
                  <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                    <strong>Patients:</strong> {formatNumber(stage.count)}
                  </Typography>
                  {stage.percentageDrop && (
                    <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                      <strong>Drop-off:</strong> {stage.percentageDrop}%
                    </Typography>
                  )}
                  <Typography variant="body2" color="white">
                    <strong>Cumulative:</strong> {stage.cumulativePercentage.toFixed(2)}%
                  </Typography>
                </Box>
              }
              arrow
            >
              <Box
                sx={{
                  p: 2,
                  border: `2px solid ${stage.color}`,
                  borderRadius: 2,
                  backgroundColor: `${stage.color}15`,
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: `0 4px 12px ${stage.color}40`,
                    backgroundColor: `${stage.color}25`
                  }
                }}
              >
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <Box
                    sx={{
                      width: 12,
                      height: 12,
                      borderRadius: '50%',
                      backgroundColor: stage.color
                    }}
                  />
                  <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                    Stage {index + 1}
                  </Typography>
                </Box>
                
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {stage.stage}
                </Typography>
                
                <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ mb: 1 }}>
                  {formatNumber(stage.count)}
                </Typography>
                
                <Box display="flex" gap={1} flexWrap="wrap">
                  {stage.percentageDrop && (
                    <Chip
                      label={`${stage.percentageDrop}% drop`}
                      size="small"
                      sx={{
                        backgroundColor: 'rgba(255, 152, 0, 0.2)',
                        color: 'rgb(230, 81, 0)',
                        fontWeight: 600,
                        fontSize: '0.7rem'
                      }}
                    />
                  )}
                  <Chip
                    label={`${stage.cumulativePercentage.toFixed(1)}% cumulative`}
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(33, 150, 243, 0.2)',
                      color: 'rgb(33, 150, 243)',
                      fontWeight: 600,
                      fontSize: '0.7rem'
                    }}
                  />
                </Box>
              </Box>
            </MuiTooltip>
          ))}
        </Box>

        {/* Summary Statistics */}
        <Box
          sx={{
            p: 3,
            backgroundColor: 'rgba(0,0,0,0.02)',
            borderRadius: 2,
            border: '1px solid rgba(0,0,0,0.08)'
          }}
        >
          <Typography variant="h6" fontWeight={600} gutterBottom>
            Funnel Summary
          </Typography>
          <Box display="flex" gap={4} flexWrap="wrap" justifyContent="center">
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="primary.main">
                {formatNumber(data[0]?.count || 0)}
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Early Detected Lung Cancer
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="success.main">
                {formatNumber(data[data.length - 1]?.count || 0)}
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                CRO (Final Stage)
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="info.main">
                {data.length > 0 ? 
                  Math.round(((data[data.length - 1]?.count || 0) / (data[0]?.count || 1)) * 100) : 0}%
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Overall Conversion Rate
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="warning.main">
                {data.length > 0 ? 
                  Math.round(data.reduce((acc, stage) => acc + (stage.percentageDrop || 0), 0) / data.length) : 0}%
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Average Attrition Rate
              </Typography>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ClinicalTrialsBarChart;
