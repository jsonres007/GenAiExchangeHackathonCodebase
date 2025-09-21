import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, Typography, Box, Button, Grid, Paper, 
  Divider, Chip, CircularProgress, Alert 
} from '@mui/material';
import { 
  FlightTakeoff, Hotel, Restaurant, Attractions, 
  CalendarToday, LocationOn, AccessTime, Edit 
} from '@mui/icons-material';

const TripDetails = () => {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // In a real app, this would fetch trip data from an API
    // For now, we'll simulate loading and then set mock data
    const timer = setTimeout(() => {
      try {
        // Mock trip data
        const mockTrip = {
          id: tripId,
          title: "European Adventure",
          destination: "Paris, France",
          startDate: "2025-10-15",
          endDate: "2025-10-25",
          budget: 3500,
          travelers: 2,
          description: "A romantic getaway to the City of Lights",
          status: "planned",
          coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&auto=format",
          activities: [
            { type: "sightseeing", name: "Eiffel Tower" },
            { type: "museum", name: "Louvre Museum" },
            { type: "dining", name: "Seine River Dinner Cruise" }
          ]
        };
        
        setTrip(mockTrip);
        setLoading(false);
      } catch (err) {
        setError("Failed to load trip details");
        setLoading(false);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [tripId]);

  const handleEditTrip = () => {
    navigate(`/app/trips/${tripId}/build`);
  };

  const handleCheckout = () => {
    navigate(`/app/trips/${tripId}/checkout`);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 8 }}>
      <Paper elevation={3} sx={{ overflow: 'hidden' }}>
        <Box
          sx={{
            height: 200,
            backgroundImage: `url(${trip.coverImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            position: 'relative'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              p: 2,
              background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
              color: 'white'
            }}
          >
            <Typography variant="h4" fontWeight="bold">{trip.title}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
              <LocationOn fontSize="small" />
              <Typography variant="subtitle1" sx={{ ml: 1 }}>{trip.destination}</Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom>Trip Details</Typography>
              <Typography variant="body1" paragraph>{trip.description}</Typography>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CalendarToday fontSize="small" color="primary" />
                <Typography variant="body1" sx={{ ml: 1 }}>
                  {new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}
                </Typography>
              </Box>
              
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <AccessTime fontSize="small" color="primary" />
                <Typography variant="body1" sx={{ ml: 1 }}>
                  {Math.ceil((new Date(trip.endDate) - new Date(trip.startDate)) / (1000 * 60 * 60 * 24))} days
                </Typography>
              </Box>
              
              <Divider sx={{ my: 2 }} />
              
              <Typography variant="h6" gutterBottom>Planned Activities</Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                {trip.activities.map((activity, index) => (
                  <Chip 
                    key={index}
                    icon={
                      activity.type === 'sightseeing' ? <Attractions fontSize="small" /> :
                      activity.type === 'museum' ? <Attractions fontSize="small" /> :
                      activity.type === 'dining' ? <Restaurant fontSize="small" /> :
                      <FlightTakeoff fontSize="small" />
                    }
                    label={activity.name}
                    variant="outlined"
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Box>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper elevation={2} sx={{ p: 2, mb: 3 }}>
                <Typography variant="h6" gutterBottom>Trip Summary</Typography>
                <Divider sx={{ mb: 2 }} />
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Destination:</Typography>
                  <Typography variant="body2" fontWeight="medium">{trip.destination}</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Duration:</Typography>
                  <Typography variant="body2" fontWeight="medium">
                    {Math.ceil((new Date(trip.endDate) - new Date(trip.startDate)) / (1000 * 60 * 60 * 24))} days
                  </Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Travelers:</Typography>
                  <Typography variant="body2" fontWeight="medium">{trip.travelers}</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Budget:</Typography>
                  <Typography variant="body2" fontWeight="medium">${trip.budget}</Typography>
                </Box>
                
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Status:</Typography>
                  <Chip 
                    label={trip.status.charAt(0).toUpperCase() + trip.status.slice(1)} 
                    color={trip.status === 'planned' ? 'primary' : 'success'} 
                    size="small" 
                  />
                </Box>
              </Paper>
              
              <Button 
                variant="contained" 
                color="primary" 
                fullWidth 
                startIcon={<Edit />}
                onClick={handleEditTrip}
                sx={{ mb: 2 }}
              >
                Edit Itinerary
              </Button>
              
              <Button 
                variant="contained" 
                color="secondary" 
                fullWidth
                onClick={handleCheckout}
              >
                Proceed to Booking
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
};

export default TripDetails;
