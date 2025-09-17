import React, { useState, useEffect } from 'react';
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup
} from 'react-simple-maps';

// World map topology data
const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

interface CountryData {
  name: string;
  value: number;
  color?: string;
}

interface WorldMapProps {
  data: CountryData[];
  onCountryClick?: (country: string) => void;
  height?: number;
  width?: number;
}

const WorldMap: React.FC<WorldMapProps> = ({ 
  data, 
  onCountryClick, 
  height = 300, 
  width = 600 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Create a map of country names to values for quick lookup
  const dataMap = data.reduce((acc, country) => {
    acc[country.name.toLowerCase()] = country;
    return acc;
  }, {} as Record<string, CountryData>);

  useEffect(() => {
    console.log('WorldMap: Component mounted with data:', data);
    setIsLoaded(true);
  }, [data]);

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

  // Function to get country stroke color
  const getCountryStroke = (countryName: string) => {
    const countryData = dataMap[countryName.toLowerCase()];
    return countryData ? '#1E40AF' : '#9CA3AF'; // Blue for data, gray for no data
  };

  if (error) {
    return (
      <div style={{ 
        width: '100%', 
        height: height, 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        border: '2px dashed #ccc',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        <div style={{ textAlign: 'center', color: '#666' }}>
          <p>Error loading world map: {error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div style={{ 
        width: '100%', 
        height: height, 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        border: '2px dashed #ccc',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        <div style={{ textAlign: 'center', color: '#666' }}>
          <p>Loading world map...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      width: '100%', 
      height: height,
      border: '1px solid #e0e0e0',
      borderRadius: '8px',
      backgroundColor: '#fafafa',
      overflow: 'hidden'
    }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 100,
          center: [0, 20]
        }}
        width={width}
        height={height}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <ZoomableGroup>
          <Geographies geography={geoUrl}>
            {({ geographies }) => {
              console.log('WorldMap: Rendering geographies:', geographies.length);
              return geographies.map((geo) => {
                const countryName = geo.properties.NAME || geo.properties.NAME_EN || '';
                const hasData = dataMap[countryName.toLowerCase()];
                
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={getCountryColor(countryName)}
                    stroke={getCountryStroke(countryName)}
                    strokeWidth={0.5}
                    style={{
                      default: {
                        fill: getCountryColor(countryName),
                        stroke: getCountryStroke(countryName),
                        strokeWidth: 0.5,
                        outline: 'none',
                        cursor: hasData ? 'pointer' : 'default',
                      },
                      hover: {
                        fill: hasData ? '#3B82F6' : '#E5E7EB',
                        stroke: hasData ? '#1E40AF' : '#9CA3AF',
                        strokeWidth: 1,
                        outline: 'none',
                        cursor: hasData ? 'pointer' : 'default',
                      },
                      pressed: {
                        fill: hasData ? '#1D4ED8' : '#E5E7EB',
                        stroke: hasData ? '#1E40AF' : '#9CA3AF',
                        strokeWidth: 1,
                        outline: 'none',
                      },
                    }}
                    onClick={() => {
                      if (hasData && onCountryClick) {
                        onCountryClick(countryName);
                      }
                    }}
                  />
                );
              });
            }}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
};

export default WorldMap;
