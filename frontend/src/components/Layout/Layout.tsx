import React, { useState } from 'react';
import {
  AppBar,
  Box,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Chip,
  Avatar,
  useTheme,
  useMediaQuery
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  Analytics as AnalyticsIcon,
  Notifications as NotificationsIcon,
  Settings as SettingsIcon,
  AccountCircle
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import WariorLogo from '../UI/WariorLogo';

const drawerWidth = 280;

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navigationItems = [
    {
      text: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/',
      description: 'Overview and key metrics'
    },
    {
      text: 'Protocols',
      icon: <DescriptionIcon />,
      path: '/protocols',
      description: 'Study protocols and AI parsing',
      chip: 'AI'
    },
    {
      text: 'Analytics',
      icon: <AnalyticsIcon />,
      path: '/analytics',
      description: 'Enrollment and performance metrics'
    }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const drawer = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <Box>
        <Toolbar
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: [2],
            py: [2],
            background: 'linear-gradient(135deg, #EBB0ED 0%, #FF7869 100%)',
            color: '#1a1a1a'
          }}
        >
          <WariorLogo variant="full" size="large" />
        </Toolbar>

        <Divider />

        <List sx={{ px: 1, mt: 1 }}>
          {navigationItems.map((item) => {
            const isActive = location.pathname === item.path ||
              (item.path !== '/' && location.pathname.startsWith(item.path));

            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    borderRadius: 2,
                    background: isActive ? 'linear-gradient(135deg, #98AED9 0%, #9C5CDB 100%)' : 'transparent',
                    color: isActive ? 'white' : '#495057',
                    '&:hover': {
                      background: isActive ? 'linear-gradient(135deg, #98AED9 0%, #7a4db8 100%)' : 'rgba(0,0,0,0.04)',
                    },
                    py: 1.5,
                    px: 2
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: isActive ? 'white' : '#9C5CDB',
                      minWidth: 48,
                      '& .MuiSvgIcon-root': {
                        fontSize: '1.5rem'
                      }
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="body1" fontWeight={isActive ? 600 : 500} sx={{ fontSize: '1.1rem' }}>
                          {item.text}
                        </Typography>
                        {item.chip && (
                          <Chip
                            label={item.chip}
                            size="small"
                            sx={{
                              height: 22,
                              fontSize: '0.75rem',
                              bgcolor: isActive ? 'rgba(255,255,255,0.2)' : 'secondary.light',
                              color: isActive ? 'white' : '#9C5CDB'
                            }}
                          />
                        )}
                      </Box>
                    }
                    secondary={
                      <Typography
                        variant="body2"
                        sx={{
                          color: isActive ? 'rgba(255,255,255,0.9)' : '#495057',
                          fontSize: '0.85rem',
                          fontWeight: 400
                        }}
                      >
                        {item.description}
                      </Typography>
                    }
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Divider sx={{ mt: 2 }} />

      {/* User Section - Positioned at the very bottom */}
      <Box sx={{ p: 2, mt: 'auto' }}>
        <Box display="flex" alignItems="center" gap={2} mb={2}>
          <Avatar sx={{ background: 'linear-gradient(135deg, #F3DFCD 0%, #FF7869 100%)', color: '#1a1a1a', width: 44, height: 44 }}>
            <AccountCircle sx={{ fontSize: '1.5rem' }} />
          </Avatar>
          <Box flex={1}>
            <Typography variant="body1" fontWeight={600} sx={{ fontSize: '1rem' }}>
              Dr. Sarah Mitchell
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
              Site Coordinator
            </Typography>
          </Box>
        </Box>

        <Box display="flex" gap={1}>
          <IconButton size="medium" color="primary">
            <NotificationsIcon fontSize="medium" />
          </IconButton>
          <IconButton size="medium" color="primary">
            <SettingsIcon fontSize="medium" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* App Bar */}
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.95) 100%)',
          color: '#1a1a1a',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          borderBottom: '1px solid',
          borderBottomColor: 'divider'
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>

          <Box flex={1} display="flex" alignItems="center" gap={2}>
            <WariorLogo variant="icon" size="medium" />
            <Typography variant="h5" noWrap component="div" color="text.primary" fontWeight={600} sx={{ fontSize: '1.5rem' }}>
              {navigationItems.find(item =>
                location.pathname === item.path ||
                (item.path !== '/' && location.pathname.startsWith(item.path))
              )?.text || 'Dashboard'}
            </Typography>
          </Box>

          {/* Status indicators */}
          <Box display="flex" alignItems="center" gap={2}>
            <Chip
              label="All Systems Online"
              size="medium"
              color="success"
              variant="outlined"
              sx={{ fontSize: '0.85rem' }}
            />
            <Box display="flex" alignItems="center" gap={0.5}>
              <Box
                sx={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  bgcolor: 'success.main',
                  animation: 'pulse 2s infinite'
                }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.85rem' }}>
                Live
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Navigation Drawer */}
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
            },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              borderRight: '1px solid',
              borderRightColor: 'divider'
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          backgroundColor: 'background.default'
        }}
      >
        <Toolbar />
        {children}
      </Box>

      {/* Global styles for animations */}
      <style>
        {`
          @keyframes pulse {
            0% {
              opacity: 1;
            }
            50% {
              opacity: 0.5;
            }
            100% {
              opacity: 1;
            }
          }
        `}
      </style>
    </Box>
  );
};

export default Layout;