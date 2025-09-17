import React from 'react';
import { Box, Typography } from '@mui/material';

interface WariorLogoProps {
  variant?: 'full' | 'icon';
  size?: 'small' | 'medium' | 'large';
}

const WariorLogo: React.FC<WariorLogoProps> = ({ 
  variant = 'full', 
  size = 'medium' 
}) => {
  const getSizeValues = () => {
    switch (size) {
      case 'small':
        return { iconSize: 28, fontSize: '1.2rem', spacing: 1 };
      case 'medium':
        return { iconSize: 36, fontSize: '1.8rem', spacing: 1.5 };
      case 'large':
        return { iconSize: 44, fontSize: '2.2rem', spacing: 2 };
      default:
        return { iconSize: 36, fontSize: '1.8rem', spacing: 1.5 };
    }
  };

  const { iconSize, fontSize, spacing } = getSizeValues();

  const LogoIcon = () => (
    <Box
      sx={{
        width: iconSize,
        height: iconSize,
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Geometric faceted shape */}
      <Box
        sx={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transform: 'perspective(100px) rotateX(15deg) rotateY(-15deg)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              linear-gradient(135deg, 
                #FFB366 0%, 
                #FF8A80 25%, 
                #E1BEE7 50%, 
                #B39DDB 75%, 
                #90CAF9 100%
              )
            `,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            filter: 'contrast(1.1) saturate(1.2)',
            opacity: 0.9
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: '10%',
            left: '10%',
            right: '10%',
            bottom: '10%',
            background: `
              linear-gradient(45deg, 
                #FFE0B2 0%, 
                #F8BBD9 30%, 
                #E1BEE7 60%, 
                #C5CAE9 100%
              )
            `,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            filter: 'blur(0.5px)',
            opacity: 0.7
          }
        }}
      />
    </Box>
  );

  if (variant === 'icon') {
    return <LogoIcon />;
  }

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: spacing
      }}
    >
      <LogoIcon />
      <Box>
        <Typography
          variant="h6"
          component="div"
          sx={{
            fontWeight: 700,
            fontSize: fontSize,
            color: '#1a1a1a',
            lineHeight: 1,
            letterSpacing: '-0.02em'
          }}
        >
          Warior
        </Typography>
        <Typography
          variant="body2"
          sx={{
            opacity: 0.9,
            fontSize: '0.85rem',
            color: '#1a1a1a',
            lineHeight: 1,
            display: 'block',
            marginTop: '2px',
            fontWeight: 500
          }}
        >
          Clinical Trial Platform
        </Typography>
      </Box>
    </Box>
  );
};

export default WariorLogo;