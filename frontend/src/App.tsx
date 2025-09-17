import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Box } from '@mui/material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// Components
import Layout from './components/Layout/Layout';
import DashboardPage from './pages/dashboard/DashboardPage';
import ProtocolsPage from './pages/protocols/ProtocolsPage';
import AnalyticsPage from './pages/analytics/AnalyticsPage';

// Context
import { ProtocolProvider } from './context/ProtocolContext';
import { NotificationProvider } from './context/NotificationContext';

// Theme configuration based on Warior design system
const theme = createTheme({
  palette: {
    primary: {
      main: '#FF7869',
      light: '#EBB0ED',
      dark: '#9C5CDB',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#98AED9',
      light: '#F3DFCD',
      dark: '#9C5CDB'
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff'
    },
    text: {
      primary: '#1a1a1a',
      secondary: '#495057'
    },
    success: {
      main: '#28a745',
      light: '#d4edda'
    },
    warning: {
      main: '#F3DFCD',
      light: '#FF7869'
    },
    error: {
      main: '#dc3545',
      light: '#f8d7da'
    },
    info: {
      main: '#98AED9',
      light: '#EBB0ED'
    }
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#1a1a1a'
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#9C5CDB'
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: '#FF7869'
    },
    h4: {
      fontSize: '1.25rem',
      fontWeight: 600,
      color: '#495057'
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      color: '#495057'
    },
    body2: {
      fontSize: '0.875rem',
      color: '#6c757d'
    }
  },
  shape: {
    borderRadius: 8
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 8,
          padding: '8px 24px',
          fontWeight: 600
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.06)',
          borderRadius: 8,
          background: 'linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.95) 100%)'
        }
      }
    }
  }
});

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <NotificationProvider>
          <ProtocolProvider>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <Box sx={{ display: 'flex', minHeight: '100vh' }}>
                <Layout>
                  <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/protocols/*" element={<ProtocolsPage />} />
                    <Route path="/analytics" element={<AnalyticsPage />} />
                  </Routes>
                </Layout>
              </Box>
            </LocalizationProvider>
          </ProtocolProvider>
        </NotificationProvider>
      </Router>
    </ThemeProvider>
  );
};

export default App;