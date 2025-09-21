import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { 
  Box, 
  Container, 
  Paper, 
  Typography, 
  AppBar, 
  Toolbar, 
  Button
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useAuth } from '../../context/AuthContext';
import Footer from '../common/Footer';

function AuthLayout() {
  const { currentUser } = useAuth();
  const theme = useTheme();
  
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      bgcolor: theme.palette.background.default
    }}>
      <AppBar position="static">
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              noWrap
              component={Link}
              to="/"
              sx={{
                mr: 2,
                fontWeight: 700,
                letterSpacing: '.1rem',
                color: 'inherit',
                textDecoration: 'none',
                flexGrow: 1
              }}
            >
              TripPlannerAI
            </Typography>
            
            <Button
              component={Link}
              to="/"
              sx={{ color: 'white' }}
            >
              Home
            </Button>
          </Toolbar>
        </Container>
      </AppBar>
      
      <Container component="main" maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
        <Paper elevation={3} sx={{ 
          p: 4, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
        }}>
          <Outlet />
        </Paper>
      </Container>
      
      <Footer />
    </Box>
  );
}

export default AuthLayout;
