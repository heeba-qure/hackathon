import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import DottedCountryMap from './DottedCountryMap';
import { generateCountryDemographicsData } from '../../utils/funnelDemo';

const DottedCountryMapDemo: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [data] = useState(generateCountryDemographicsData());
  const [viewMode, setViewMode] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredData = data.filter(country => {
    const maxValue = Math.max(...data.map(d => d.value));
    const intensity = country.value / maxValue;
    
    switch (viewMode) {
      case 'high':
        return intensity > 0.7;
      case 'medium':
        return intensity > 0.4 && intensity <= 0.7;
      case 'low':
        return intensity <= 0.4;
      default:
        return true;
    }
  });

  const topCountries = data
    .sort((a, b) => b.value - a.value)
    .slice(0, 10);

  const getEnrollmentLevel = (value: number) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const intensity = value / maxValue;
    
    if (intensity > 0.7) return { level: 'High', color: '#1E40AF' };
    if (intensity > 0.4) return { level: 'Medium', color: '#3B82F6' };
    return { level: 'Low', color: '#60A5FA' };
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
        Dotted Country Map Demo
      </Typography>
      <Typography variant="body1" color="text.secondary" mb={4}>
        Interactive dotted world map showing patient enrollment demographics across countries.
        Click on dots to see country details, or use filters to view specific enrollment levels.
      </Typography>

      <Box display="flex" gap={3} flexWrap="wrap">
        {/* Map Section */}
        <Box flex="2" minWidth="600px">
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" mb={3}>
                <Typography variant="h6" fontWeight={600}>
                  Patient Enrollment by Country
                </Typography>
                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <InputLabel>Filter by Level</InputLabel>
                  <Select
                    value={viewMode}
                    onChange={(e) => setViewMode(e.target.value as any)}
                    label="Filter by Level"
                  >
                    <MenuItem value="all">All Countries</MenuItem>
                    <MenuItem value="high">High Enrollment</MenuItem>
                    <MenuItem value="medium">Medium Enrollment</MenuItem>
                    <MenuItem value="low">Low Enrollment</MenuItem>
                  </Select>
                </FormControl>
              </Box>
              
              <DottedCountryMap
                data={filteredData}
                height={400}
                width={800}
                showLegend={true}
                onCountryClick={(country) => {
                  setSelectedCountry(country);
                }}
              />
              
              {selectedCountry && (
                <Box mt={2} p={2} bgcolor="primary.50" borderRadius={1}>
                  <Typography variant="body2" color="primary.main">
                    Selected: {selectedCountry} - {data.find(d => d.name === selectedCountry)?.value} patients
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>

        {/* Country List Section */}
        <Box flex="1" minWidth="400px">
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight={600}>
                Top Countries by Enrollment
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Countries with highest patient enrollment numbers
              </Typography>
              
              <List disablePadding>
                {topCountries.map((country, index) => {
                  const enrollmentLevel = getEnrollmentLevel(country.value);
                  return (
                    <React.Fragment key={country.name}>
                      <ListItem 
                        disablePadding 
                        sx={{ 
                          py: 1.5,
                          cursor: 'pointer',
                          '&:hover': { bgcolor: 'action.hover' }
                        }}
                        onClick={() => setSelectedCountry(country.name)}
                      >
                        <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                          <Box display="flex" alignItems="center" gap={2}>
                            <Typography variant="body2" fontWeight={600} color="text.secondary">
                              #{index + 1}
                            </Typography>
                            <Typography variant="body1" fontWeight={selectedCountry === country.name ? 600 : 400}>
                              {country.name}
                            </Typography>
                          </Box>
                          <Box display="flex" alignItems="center" gap={1}>
                            <Typography variant="body1" fontWeight={600}>
                              {country.value.toLocaleString()}
                            </Typography>
                            <Chip
                              label={enrollmentLevel.level}
                              size="small"
                              sx={{
                                bgcolor: enrollmentLevel.color,
                                color: 'white',
                                fontSize: '0.75rem',
                                height: 20
                              }}
                            />
                          </Box>
                        </Box>
                      </ListItem>
                      {index < topCountries.length - 1 && <Divider />}
                    </React.Fragment>
                  );
                })}
              </List>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Statistics Section */}
      <Box mt={4}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight={600}>
              Enrollment Statistics
            </Typography>
            <Box display="flex" gap={4} flexWrap="wrap">
              <Box>
                <Typography variant="body2" color="text.secondary">Total Countries</Typography>
                <Typography variant="h4" fontWeight={700}>{data.length}</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Patients</Typography>
                <Typography variant="h4" fontWeight={700}>
                  {data.reduce((sum, country) => sum + country.value, 0).toLocaleString()}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Average per Country</Typography>
                <Typography variant="h4" fontWeight={700}>
                  {Math.round(data.reduce((sum, country) => sum + country.value, 0) / data.length).toLocaleString()}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Top Country</Typography>
                <Typography variant="h4" fontWeight={700}>
                  {topCountries[0]?.name}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default DottedCountryMapDemo;
