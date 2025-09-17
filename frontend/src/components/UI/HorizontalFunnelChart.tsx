import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
  Tooltip
} from '@mui/material';
import {
  TrendingDown,
  ArrowDownward
} from '@mui/icons-material';

interface FunnelStage {
  id: string;
  name: string;
  users: number;
  dropOff?: number;
  color: string;
}

interface HorizontalFunnelChartProps {
  data: FunnelStage[];
  title?: string;
  subtitle?: string;
}

const HorizontalFunnelChart: React.FC<HorizontalFunnelChartProps> = ({
  data,
  title = "Clinical Trial Patient Funnel",
  subtitle = "Track patient progression through each stage of the clinical trial process"
}) => {
  const maxUsers = Math.max(...data.map(stage => stage.users));

  const getOrangeShade = (index: number, total: number) => {
    // Create gradient from light to dark orange for clinical trial stages
    const orangeShades = [
      'rgba(255, 183, 77, 0.9)',   // Light orange
      'rgba(255, 152, 0, 0.9)',    // Medium light orange
      'rgba(255, 111, 0, 0.9)',    // Medium orange
      'rgba(230, 81, 0, 0.9)',     // Medium dark orange
      'rgba(191, 54, 12, 0.9)',    // Dark orange
      'rgba(159, 43, 10, 0.9)',    // Darker orange
      'rgba(134, 32, 8, 0.9)'      // Darkest orange
    ];
    return orangeShades[Math.min(index, orangeShades.length - 1)];
  };

  const formatNumber = (num: number) => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}k`;
    }
    return num.toString();
  };

  return (
    <Card elevation={2}>
      <CardContent>

        {/* Curved Funnel Chart */}
        <Box 
          sx={{ 
            position: 'relative',
            height: 300,
            mt: 4,
            mb: 4,
            overflowX: 'auto',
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
          {/* Stage Labels and Numbers */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              mb: 2,
              px: 2
            }}
          >
            {data.map((stage, index) => (
              <Box key={stage.id} sx={{ textAlign: 'center', flex: 1 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {stage.name}
                </Typography>
                <Typography variant="h5" fontWeight={700} color="primary.main" gutterBottom>
                  {formatNumber(stage.users)}
                </Typography>
                {stage.dropOff && (
                  <Chip
                    label={`${stage.dropOff}%`}
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(255, 152, 0, 0.2)',
                      color: 'rgb(230, 81, 0)',
                      fontWeight: 600,
                      fontSize: '0.75rem'
                    }}
                  />
                )}
              </Box>
            ))}
          </Box>

          {/* Curved Funnel Shape */}
          <Box
            sx={{
              position: 'relative',
              height: 150,
              background: `linear-gradient(to right, 
                ${getOrangeShade(0, data.length)} 0%, 
                ${getOrangeShade(1, data.length)} 20%, 
                ${getOrangeShade(2, data.length)} 40%, 
                ${getOrangeShade(3, data.length)} 60%, 
                ${getOrangeShade(4, data.length)} 80%, 
                ${getOrangeShade(Math.min(5, data.length - 1), data.length)} 100%)`,
              clipPath: 'polygon(0% 0%, 100% 0%, 95% 100%, 5% 100%)',
              borderRadius: '8px 8px 0 0',
              boxShadow: '0 4px 20px rgba(255, 152, 0, 0.3)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 30px rgba(255, 152, 0, 0.4)',
              }
            }}
          >
            {/* Conversion Rate Labels */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 20,
                left: 0,
                right: 0,
                display: 'flex',
                justifyContent: 'space-around',
                px: 4
              }}
            >
              {data.map((stage, index) => {
                const conversionRate = index === 0 ? 100 : 
                  Math.round(((stage.users / data[0].users) * 100) * 100) / 100;
                
                return (
                  <Typography
                    key={stage.id}
                    variant="caption"
                    sx={{
                      color: 'white',
                      fontWeight: 600,
                      backgroundColor: 'rgba(0,0,0,0.3)',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                      fontSize: '0.7rem'
                    }}
                  >
                    {conversionRate.toFixed(2)}%
                  </Typography>
                );
              })}
            </Box>
          </Box>

          {/* Interactive Hover Areas */}
          {data.map((stage, index) => {
            const leftPosition = (index / (data.length - 1)) * 100;
            const width = 100 / data.length;
            
            return (
              <Tooltip
                key={`tooltip-${stage.id}`}
                title={
                  <Box sx={{ p: 1, maxWidth: 300 }}>
                    <Typography variant="h6" fontWeight={700} color="white" gutterBottom>
                      {stage.name}
                    </Typography>
                    <Typography variant="body2" color="rgba(255,255,255,0.9)" sx={{ mb: 2 }}>
                      Stage {index + 1} of {data.length}
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                        <strong>👥 Patients:</strong> {stage.users.toLocaleString()}
                      </Typography>
                      {stage.dropOff && (
                        <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                          <strong>📉 Drop-off:</strong> {stage.dropOff}%
                        </Typography>
                      )}
                      <Typography variant="body2" color="white" sx={{ mb: 1 }}>
                        <strong>📊 Conversion:</strong> {index === 0 ? 100 : 
                          Math.round(((stage.users / data[0].users) * 100) * 100) / 100}%
                      </Typography>
                    </Box>
                  </Box>
                }
                arrow
                placement="top"
                componentsProps={{
                  tooltip: {
                    sx: {
                      backgroundColor: getOrangeShade(index, data.length),
                      border: `2px solid ${getOrangeShade(index, data.length)}`,
                      borderRadius: 2,
                      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                      maxWidth: 350,
                    }
                  }
                }}
              >
                <Box
                  sx={{
                    position: 'absolute',
                    left: `${leftPosition}%`,
                    width: `${width}%`,
                    height: '100%',
                    top: 0,
                    cursor: 'pointer',
                    zIndex: 10
                  }}
                />
              </Tooltip>
            );
          })}
        </Box>

        {/* Summary Stats - only show on hover or as minimal info */}
        <Box
          sx={{
            mt: 4,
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
                {formatNumber(data[0]?.users || 0)}
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Total Patients Screened
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="success.main">
                {formatNumber(data[data.length - 1]?.users || 0)}
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Successfully Enrolled
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="info.main">
                {data.length > 0 ? 
                  Math.round(((data[data.length - 1]?.users || 0) / (data[0]?.users || 1)) * 100) : 0}%
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Enrollment Rate
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="h4" fontWeight={700} color="warning.main">
                {data.length > 0 ? 
                  Math.round(data.reduce((acc, stage) => acc + (stage.dropOff || 0), 0) / data.length) : 0}%
              </Typography>
              <Typography variant="body2" color="text.secondary" fontWeight={500}>
                Avg. Attrition Rate
              </Typography>
            </Box>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default HorizontalFunnelChart;
