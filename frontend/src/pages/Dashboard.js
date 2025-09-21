import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardActions,
  Button,
  Chip,
  Divider,
  CircularProgress,
  Alert,
  useTheme
} from '@mui/material';
import { 
  Add as AddIcon,
  FlightTakeoff as FlightIcon,
  CalendarToday as CalendarIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Mock API service - replace with actual API calls
const fetchUserTrips = async (userId) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          id: 'trip1',
          title: 'Weekend in Goa',
          destination: 'Goa, India',
          start_date: '2023-08-15',
          end_date: '2023-08-17',
          status: 'planning'
        },
        {
          id: 'trip2',
          title: 'Himalayan Adventure',
          destination: 'Manali, India',
          start_date: '2023-09-10',
          end_date: '2023-09-17',
          status: 'planning'
        },
        {
          id: 'trip3',
          title: 'Kerala Backwaters',
          destination: 'Kerala, India',
          start_date: '2023-10-05',
          end_date: '2023-10-12',
          status: 'booked'
        }
      ]);
    }, 1000);
  });
};

function Dashboard() {
  const { currentUser } = useAuth();
  const theme = useTheme();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadTrips = async () => {
      try {
        setLoading(true);
        const userTrips = await fetchUserTrips(currentUser.uid);
        setTrips(userTrips);
        setError(null);
      } catch (err) {
        console.error('Error loading trips:', err);
        setError('Failed to load your trips. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    loadTrips();
  }, [currentUser]);
  
  const getStatusColor = (status) => {
    switch (status) {
      case 'planning':
        return theme.palette.info.main;
      case 'booked':
        return theme.palette.success.main;
      default:
        return theme.palette.grey[500];
    }
  };
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };
  
  return (
    <Container maxWidth="lg">
      <Box sx={{ pt: 4, pb: 2 }}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs>
            <Typography variant="h4" component="h1" gutterBottom>
              My Trips
            </Typography>
          </Grid>
          <Grid item>
            <Button
              component={RouterLink}
              to="/app/trips/new"
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
            >
              Plan New Trip
            </Button>
          </Grid>
        </Grid>
      </Box>
      
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error" sx={{ my: 2 }}>{error}</Alert>
      ) : trips.length === 0 ? (
        <Box sx={{ 
          my: 4, 
          p: 4, 
          textAlign: 'center',
          border: `1px dashed ${theme.palette.divider}`,
          borderRadius: 2
        }}>
          <Typography variant="h6" gutterBottom>
            You don't have any trips yet
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Start planning your first adventure with TripPlannerAI
          </Typography>
          <Button
            component={RouterLink}
            to="/app/trips/new"
            variant="contained"
            color="primary"
            startIcon={<AddIcon />}
          >
            Plan Your First Trip
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {trips.map((trip) => (
            <Grid item key={trip.id} xs={12} md={6} lg={4}>
              <Card 
                sx={{ 
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Typography variant="h5" component="h2">
                      {trip.title}
                    </Typography>
                    <Chip 
                      label={trip.status === 'planning' ? 'Planning' : 'Booked'} 
                      size="small"
                      sx={{ 
                        bgcolor: getStatusColor(trip.status),
                        color: 'white'
                      }}
                    />
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <LocationIcon fontSize="small" color="action" sx={{ mr: 1 }} />
                    <Typography variant="body1" color="text.secondary">
                      {trip.destination}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <CalendarIcon fontSize="small" color="action" sx={{ mr: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      {formatDate(trip.start_date)} - {formatDate(trip.end_date)}
                    </Typography>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      {trip.status === 'planning' ? 'Not booked yet' : 'Trip confirmed'}
                    </Typography>
                    <FlightIcon 
                      color={trip.status === 'booked' ? 'success' : 'disabled'} 
                    />
                  </Box>
                </CardContent>
                
                <CardActions>
                  <Button 
                    component={RouterLink}
                    to={`/app/trips/${trip.id}`}
                    size="small" 
                    color="primary"
                    fullWidth
                  >
                    View Details
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
}

export default Dashboard;
