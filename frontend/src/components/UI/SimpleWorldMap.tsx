import React from 'react';
import { Box, Typography } from '@mui/material';

interface CountryData {
  name: string;
  value: number;
  color?: string;
}

interface SimpleWorldMapProps {
  data: CountryData[];
  onCountryClick?: (country: string) => void;
  height?: number;
  width?: number;
}

const SimpleWorldMap: React.FC<SimpleWorldMapProps> = ({ 
  data, 
  onCountryClick, 
  height = 250, 
  width = 600 
}) => {
  // Create a map of country names to values for quick lookup
  const dataMap = data.reduce((acc, country) => {
    acc[country.name.toLowerCase()] = country;
    return acc;
  }, {} as Record<string, CountryData>);

  // Function to get country color based on data
  const getCountryColor = (countryName: string) => {
    const countryData = dataMap[countryName.toLowerCase()];
    if (!countryData) return '#E5E7EB'; // Default gray for countries without data
    
    // Color scale based on value
    const maxValue = Math.max(...data.map(d => d.value));
    const intensity = countryData.value / maxValue;
    
    // Color gradient from light blue to dark blue
    const hue = 220; // Blue hue
    const saturation = 60;
    const lightness = 90 - (intensity * 40); // From 90% to 50% lightness
    
    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };

  // Mock world map using simple shapes and text
  const renderMockMap = () => {
    return (
      <Box sx={{ 
        width: '100%', 
        height: height,
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        backgroundColor: '#fafafa',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Mock continents */}
        <Box sx={{
          position: 'absolute',
          top: '20%',
          left: '15%',
          width: '25%',
          height: '30%',
          backgroundColor: getCountryColor('United States'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('United States')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            USA
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '15%',
          left: '45%',
          width: '20%',
          height: '25%',
          backgroundColor: getCountryColor('United Kingdom'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('United Kingdom')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            UK
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          width: '18%',
          height: '20%',
          backgroundColor: getCountryColor('Germany'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('Germany')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            DE
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '30%',
          left: '45%',
          width: '15%',
          height: '18%',
          backgroundColor: getCountryColor('France'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('France')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            FR
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '60%',
          left: '70%',
          width: '20%',
          height: '25%',
          backgroundColor: getCountryColor('China'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('China')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            CN
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '70%',
          left: '60%',
          width: '18%',
          height: '20%',
          backgroundColor: getCountryColor('India'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('India')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            IN
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '75%',
          left: '20%',
          width: '15%',
          height: '18%',
          backgroundColor: getCountryColor('Brazil'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('Brazil')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            BR
          </Typography>
        </Box>

        <Box sx={{
          position: 'absolute',
          top: '80%',
          left: '80%',
          width: '15%',
          height: '15%',
          backgroundColor: getCountryColor('Australia'),
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          '&:hover': { backgroundColor: '#3B82F6' }
        }} onClick={() => onCountryClick?.('Australia')}>
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            AU
          </Typography>
        </Box>

        {/* Legend */}
        <Box sx={{
          position: 'absolute',
          bottom: '10px',
          right: '10px',
          backgroundColor: 'rgba(255, 255, 255, 0.9)',
          padding: '8px',
          borderRadius: '4px',
          fontSize: '12px'
        }}>
          <Typography variant="caption" sx={{ display: 'block', fontWeight: 'bold' }}>
            Patient Enrollment
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px', mt: '4px' }}>
            <Box sx={{ width: '12px', height: '12px', backgroundColor: '#3B82F6', borderRadius: '2px' }} />
            <Typography variant="caption">High</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Box sx={{ width: '12px', height: '12px', backgroundColor: '#93C5FD', borderRadius: '2px' }} />
            <Typography variant="caption">Medium</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Box sx={{ width: '12px', height: '12px', backgroundColor: '#E5E7EB', borderRadius: '2px' }} />
            <Typography variant="caption">Low/None</Typography>
          </Box>
        </Box>
      </Box>
    );
  };

  return renderMockMap();
};

export default SimpleWorldMap;
