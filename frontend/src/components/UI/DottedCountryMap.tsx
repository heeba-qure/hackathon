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
  coordinates?: [number, number];
}

interface DottedCountryMapProps {
  data: CountryData[];
  onCountryClick?: (country: string) => void;
  height?: number;
  width?: number;
  showLegend?: boolean;
  maxDots?: number;
}

// Country coordinates for major countries
const countryCoordinates: Record<string, [number, number]> = {
  'United States': [-95.7129, 37.0902],
  'United Kingdom': [-3.4360, 55.3781],
  'Canada': [-106.3468, 56.1304],
  'Germany': [10.4515, 51.1657],
  'France': [2.2137, 46.2276],
  'Italy': [12.5674, 41.8719],
  'Spain': [-3.7492, 40.4637],
  'Brazil': [-51.9253, -14.2350],
  'India': [78.9629, 20.5937],
  'China': [104.1954, 35.8617],
  'Japan': [138.2529, 36.2048],
  'Australia': [133.7751, -25.2744],
  'South Korea': [127.7669, 35.9078],
  'Netherlands': [5.2913, 52.1326],
  'Sweden': [18.6435, 60.1282],
  'Norway': [8.4689, 60.4720],
  'Denmark': [9.5018, 56.2639],
  'Finland': [25.7482, 61.9241],
  'Switzerland': [8.2275, 46.8182],
  'Austria': [14.5501, 47.5162],
  'Belgium': [4.4699, 50.5039],
  'Poland': [19.1346, 51.9194],
  'Russia': [105.3188, 61.5240],
  'Turkey': [35.2433, 38.9637],
  'South Africa': [22.9375, -30.5595],
  'Mexico': [-102.5528, 23.6345],
  'Argentina': [-63.6167, -38.4161],
  'Chile': [-71.5430, -35.6751],
  'Colombia': [-74.2973, 4.5709],
  'Peru': [-75.0152, -9.1900],
  'Venezuela': [-66.5897, 6.4238],
  'Egypt': [30.8025, 26.0975],
  'Nigeria': [8.6753, 9.0820],
  'Kenya': [37.9062, -0.0236],
  'Morocco': [-7.0926, 31.6295],
  'Algeria': [1.6596, 28.0339],
  'Tunisia': [9.5375, 33.8869],
  'Israel': [34.8516, 31.0461],
  'Saudi Arabia': [45.0792, 23.8859],
  'United Arab Emirates': [53.8478, 23.4241],
  'Iran': [53.6880, 32.4279],
  'Iraq': [43.6793, 33.2232],
  'Pakistan': [69.3451, 30.3753],
  'Bangladesh': [90.3563, 23.6850],
  'Sri Lanka': [80.7718, 7.8731],
  'Thailand': [100.9925, 15.8700],
  'Vietnam': [108.2772, 14.0583],
  'Philippines': [121.7740, 12.8797],
  'Indonesia': [113.9213, -0.7893],
  'Malaysia': [101.9758, 4.2105],
  'Singapore': [103.8198, 1.3521],
  'New Zealand': [174.8860, -40.9006]
};

const DottedCountryMap: React.FC<DottedCountryMapProps> = ({ 
  data, 
  onCountryClick, 
  height = 400, 
  width = 800,
  showLegend = true,
  maxDots = 50
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Create a map of country names to values for quick lookup
  const dataMap = data.reduce((acc, country) => {
    acc[country.name.toLowerCase()] = country;
    return acc;
  }, {} as Record<string, CountryData>);

  useEffect(() => {
    console.log('DottedCountryMap: Component mounted with data:', data);
    setIsLoaded(true);
  }, [data]);

  // Function to get dot size based on value
  const getDotSize = (value: number) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const minSize = 3;
    const maxSize = 12;
    return minSize + (value / maxValue) * (maxSize - minSize);
  };

  // Function to get dot color based on value
  const getDotColor = (value: number) => {
    const maxValue = Math.max(...data.map(d => d.value));
    const intensity = value / maxValue;
    
    if (intensity > 0.7) return '#1E40AF'; // Dark blue for high values
    if (intensity > 0.4) return '#3B82F6'; // Medium blue for medium values
    return '#60A5FA'; // Light blue for low values
  };

  // Function to get country coordinates
  const getCountryCoordinates = (countryName: string): [number, number] | null => {
    return countryCoordinates[countryName] || null;
  };

  // Generate dots for countries with data
  const generateDots = () => {
    return data
      .filter(country => getCountryCoordinates(country.name))
      .map((country, index) => {
        const coords = getCountryCoordinates(country.name);
        if (!coords) return null;

        return (
          <circle
            key={`dot-${index}`}
            cx={coords[0]}
            cy={coords[1]}
            r={getDotSize(country.value)}
            fill={getDotColor(country.value)}
            stroke="#ffffff"
            strokeWidth={1}
            style={{
              cursor: 'pointer',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))'
            }}
            onClick={() => onCountryClick?.(country.name)}
            onMouseEnter={(e) => {
              e.currentTarget.style.fill = '#1D4ED8';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.fill = getDotColor(country.value);
              e.currentTarget.style.transform = 'scale(1)';
            }}
          />
        );
      })
      .filter(Boolean);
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
      overflow: 'hidden',
      position: 'relative'
    }}>
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 120,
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
              return geographies.map((geo) => {
                const countryName = geo.properties.NAME || geo.properties.NAME_EN || '';
                const hasData = dataMap[countryName.toLowerCase()];
                
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill="#E5E7EB"
                    stroke="#D1D5DB"
                    strokeWidth={0.5}
                    style={{
                      default: {
                        fill: "#E5E7EB",
                        stroke: "#D1D5DB",
                        strokeWidth: 0.5,
                        outline: 'none',
                        cursor: 'default',
                      },
                      hover: {
                        fill: "#F3F4F6",
                        stroke: "#9CA3AF",
                        strokeWidth: 1,
                        outline: 'none',
                        cursor: 'default',
                      },
                    }}
                  />
                );
              });
            }}
          </Geographies>
          {generateDots()}
        </ZoomableGroup>
      </ComposableMap>
      
      {showLegend && (
        <div style={{
          position: 'absolute',
          top: '10px',
          right: '10px',
          backgroundColor: 'white',
          padding: '12px',
          borderRadius: '6px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          fontSize: '12px',
          minWidth: '150px'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: '8px', color: '#374151' }}>
            Patient Enrollment
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ 
              width: '8px', 
              height: '8px', 
              borderRadius: '50%', 
              backgroundColor: '#1E40AF', 
              marginRight: '8px' 
            }}></div>
            <span>High enrollment</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '4px' }}>
            <div style={{ 
              width: '6px', 
              height: '6px', 
              borderRadius: '50%', 
              backgroundColor: '#3B82F6', 
              marginRight: '8px' 
            }}></div>
            <span>Medium enrollment</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '4px', 
              height: '4px', 
              borderRadius: '50%', 
              backgroundColor: '#60A5FA', 
              marginRight: '8px' 
            }}></div>
            <span>Low enrollment</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default DottedCountryMap;
