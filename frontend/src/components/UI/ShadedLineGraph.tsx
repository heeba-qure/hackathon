import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  useTheme
} from '@mui/material';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
  ReferenceLine
} from 'recharts';

interface DataPoint {
  [key: string]: string | number;
}

interface ShadedLineGraphProps {
  data: DataPoint[];
  xAxisKey: string;
  yAxisKey: string;
  title?: string;
  subtitle?: string;
  height?: number;
  showArea?: boolean;
  showDots?: boolean;
  strokeColor?: string;
  fillColor?: string;
  strokeWidth?: number;
  showGrid?: boolean;
  showReferenceLine?: boolean;
  referenceValue?: number;
  referenceLabel?: string;
  tooltipFormatter?: (value: any, name: string) => [string, string];
  xAxisFormatter?: (value: any) => string;
  yAxisFormatter?: (value: any) => string;
  domain?: [number, number] | [string, string];
}

const ShadedLineGraph: React.FC<ShadedLineGraphProps> = ({
  data,
  xAxisKey,
  yAxisKey,
  title = "Performance Trends",
  subtitle = "Track key metrics over time",
  height = 300,
  showArea = true,
  showDots = true,
  strokeColor = "#2E5BA6",
  fillColor = "rgba(46, 91, 166, 0.1)",
  strokeWidth = 3,
  showGrid = true,
  showReferenceLine = false,
  referenceValue,
  referenceLabel = "Target",
  tooltipFormatter,
  xAxisFormatter,
  yAxisFormatter,
  domain
}) => {
  const theme = useTheme();

  const defaultTooltipFormatter = (value: any, name: string) => {
    if (typeof value === 'number') {
      return [value.toLocaleString(), name];
    }
    return [value, name];
  };

  const defaultXAxisFormatter = (value: any) => {
    if (typeof value === 'string' && value.includes('-')) {
      return new Date(value).toLocaleDateString();
    }
    return value.toString();
  };

  const defaultYAxisFormatter = (value: any) => {
    if (typeof value === 'number') {
      return value.toLocaleString();
    }
    return value.toString();
  };

  return (
    <Card elevation={2}>
      <CardContent>
        <Box mb={3}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

        <ResponsiveContainer width="100%" height={height}>
          {showArea ? (
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />}
              <XAxis 
                dataKey={xAxisKey}
                tickFormatter={xAxisFormatter || defaultXAxisFormatter}
                stroke={theme.palette.text.secondary}
                fontSize={12}
              />
              <YAxis 
                domain={domain}
                tickFormatter={yAxisFormatter || defaultYAxisFormatter}
                stroke={theme.palette.text.secondary}
                fontSize={12}
              />
              <Tooltip
                formatter={tooltipFormatter || defaultTooltipFormatter}
                labelFormatter={(value) => xAxisFormatter ? xAxisFormatter(value) : defaultXAxisFormatter(value)}
                contentStyle={{
                  backgroundColor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: theme.shape.borderRadius,
                  boxShadow: theme.shadows[3]
                }}
              />
              {showReferenceLine && referenceValue !== undefined && (
                <ReferenceLine 
                  y={referenceValue} 
                  stroke={theme.palette.error.main}
                  strokeDasharray="5 5"
                  label={{ value: referenceLabel, position: "top" }}
                />
              )}
              <Area
                type="monotone"
                dataKey={yAxisKey}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                fill={fillColor}
                dot={showDots ? { fill: strokeColor, strokeWidth: 2, r: 4 } : false}
                activeDot={{ r: 6, fill: strokeColor, stroke: theme.palette.background.paper, strokeWidth: 2 }}
              />
            </AreaChart>
          ) : (
            <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              {showGrid && <CartesianGrid strokeDasharray="3 3" stroke={theme.palette.divider} />}
              <XAxis 
                dataKey={xAxisKey}
                tickFormatter={xAxisFormatter || defaultXAxisFormatter}
                stroke={theme.palette.text.secondary}
                fontSize={12}
              />
              <YAxis 
                domain={domain}
                tickFormatter={yAxisFormatter || defaultYAxisFormatter}
                stroke={theme.palette.text.secondary}
                fontSize={12}
              />
              <Tooltip
                formatter={tooltipFormatter || defaultTooltipFormatter}
                labelFormatter={(value) => xAxisFormatter ? xAxisFormatter(value) : defaultXAxisFormatter(value)}
                contentStyle={{
                  backgroundColor: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`,
                  borderRadius: theme.shape.borderRadius,
                  boxShadow: theme.shadows[3]
                }}
              />
              {showReferenceLine && referenceValue !== undefined && (
                <ReferenceLine 
                  y={referenceValue} 
                  stroke={theme.palette.error.main}
                  strokeDasharray="5 5"
                  label={{ value: referenceLabel, position: "top" }}
                />
              )}
              <Line
                type="monotone"
                dataKey={yAxisKey}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                dot={showDots ? { fill: strokeColor, strokeWidth: 2, r: 4 } : false}
                activeDot={{ r: 6, fill: strokeColor, stroke: theme.palette.background.paper, strokeWidth: 2 }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default ShadedLineGraph;
