import React from 'react';
import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { useTheme } from '@mui/material/styles';

function Footer() {
  const theme = useTheme();
  
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: theme.palette.mode === 'light' 
          ? theme.palette.grey[200] 
          : theme.palette.grey[900],
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              TripPlannerAI
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Your AI-powered travel companion for personalized trip planning.
            </Typography>
          </Grid>
          
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Quick Links
            </Typography>
            <Link href="/" color="text.secondary" display="block">Home</Link>
            <Link href="/app" color="text.secondary" display="block">Dashboard</Link>
            <Link href="/app/trips/new" color="text.secondary" display="block">Plan a Trip</Link>
          </Grid>
          
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Support
            </Typography>
            <Link href="#" color="text.secondary" display="block">Help Center</Link>
            <Link href="#" color="text.secondary" display="block">Privacy Policy</Link>
            <Link href="#" color="text.secondary" display="block">Terms of Service</Link>
          </Grid>
        </Grid>
        
        <Box mt={3}>
          <Typography variant="body2" color="text.secondary" align="center">
            {'© '}
            {new Date().getFullYear()}
            {' TripPlannerAI. All rights reserved.'}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
