import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { 
  Container, Typography, Box, Button, Grid, Paper, 
  Divider, Stepper, Step, StepLabel, StepContent, 
  Card, CardContent, CardMedia, CircularProgress, Alert 
} from '@mui/material';
import { 
  FlightTakeoff, FlightLand, Hotel, Restaurant, 
  Attractions, DirectionsCar, AccessTime, LocationOn,
  WbSunny as MorningIcon,
  Brightness4 as AfternoonIcon,
  Brightness3 as EveningIcon
} from '@mui/icons-material';

const ItineraryView = () => {
  const { tripId, itineraryId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Check if we have itinerary data passed via location state
  const passedItineraryData = location.state?.itineraryData;

  useEffect(() => {
    // If we have itinerary data passed from the previous page, use it
    if (passedItineraryData) {
      setItinerary(passedItineraryData);
      setLoading(false);
      return;
    }
    
    // Otherwise, fetch the itinerary data from localStorage or use a fallback
    const timer = setTimeout(() => {
      try {
        // Try to get itinerary data from localStorage first
        const storedItineraryData = localStorage.getItem(`itinerary_${itineraryId}`);
        let loadedItinerary = null;
        
        if (storedItineraryData) {
          try {
            loadedItinerary = JSON.parse(storedItineraryData);
          } catch (e) {
            console.error('Error parsing stored itinerary data:', e);
          }
        }
        
        // Try to get trip data from localStorage
        const storedTripData = localStorage.getItem(`trip_${tripId}`);
        let tripData = null;
        
        if (storedTripData) {
          try {
            tripData = JSON.parse(storedTripData);
          } catch (e) {
            console.error('Error parsing stored trip data:', e);
          }
        }
        
        // If we have itinerary data, use it
        if (loadedItinerary) {
          setItinerary(loadedItinerary);
          setLoading(false);
          return;
        }
        
        // If we have trip data but no itinerary, create a basic itinerary structure
        if (tripData) {
          // Calculate number of days in the trip
          const startDate = new Date(tripData.start_date);
          const endDate = new Date(tripData.end_date);
          const dayDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
          
          // Create a basic itinerary structure based on trip data
          const generatedItinerary = {
            id: itineraryId,
            tripId: tripId,
            title: tripData.destination || 'Your Trip',
            days: []
          };
          
          // Generate days
          for (let i = 0; i < dayDiff; i++) {
            const currentDate = new Date(startDate);
            currentDate.setDate(startDate.getDate() + i);
            
            generatedItinerary.days.push({
              date: currentDate.toISOString().split('T')[0],
              activities: {
                morning: [{
                  name: 'Free time',
                  description: 'Explore ' + tripData.destination
                }],
                afternoon: [{
                  name: 'Local sightseeing',
                  description: 'Visit popular attractions in ' + tripData.destination
                }],
                evening: [{
                  name: 'Dinner',
                  description: 'Try local cuisine'
                }]
              }
            });
          }
          
          setItinerary(generatedItinerary);
          setLoading(false);
          return;
        }
        
        // If we have neither itinerary nor trip data, create a placeholder
        const placeholderItinerary = {
          id: itineraryId,
          tripId: tripId,
          title: 'Your Trip',
          days: [{
            date: new Date().toISOString().split('T')[0],
            activities: {
              morning: [{
                name: 'Morning activity',
                description: 'Description not available'
              }],
              afternoon: [{
                name: 'Afternoon activity',
                description: 'Description not available'
              }],
              evening: [{
                name: 'Evening activity',
                description: 'Description not available'
              }]
            }
          }]
        };
        
        setItinerary(placeholderItinerary);
        setLoading(false);
      } catch (err) {
        setError("Failed to load itinerary details");
        setLoading(false);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [tripId, itineraryId, passedItineraryData]);

  const handleBookNow = () => {
    // Store the itinerary data in localStorage for use in Checkout
    localStorage.setItem(`itinerary_${itinerary.id}`, JSON.stringify(itinerary));
    
    // Pass the itineraryId to the checkout page
    navigate(`/app/trips/${tripId}/checkout`, {
      state: { itineraryId: itinerary.id }
    });
  };

  const handleEditItinerary = () => {
    navigate(`/app/trips/${tripId}/build`);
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
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h4" gutterBottom>{itinerary.title || 'Weekend in Goa'}</Typography>
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          {(() => {
            // Try to get trip data from localStorage
            const storedTripData = localStorage.getItem(`trip_${tripId}`);
            let tripDates = { start_date: null, end_date: null };
            
            if (storedTripData) {
              try {
                const tripData = JSON.parse(storedTripData);
                tripDates.start_date = tripData.start_date;
                tripDates.end_date = tripData.end_date;
              } catch (e) {
                console.error('Error parsing stored trip data:', e);
              }
            }
            
            const startDate = tripDates.start_date ? new Date(tripDates.start_date).toLocaleDateString() : 
              (itinerary.days[0].date && !isNaN(new Date(itinerary.days[0].date).getTime()) ? 
                new Date(itinerary.days[0].date).toLocaleDateString() : 'Start Date');
                
            const endDate = tripDates.end_date ? new Date(tripDates.end_date).toLocaleDateString() : 
              (itinerary.days[itinerary.days.length - 1].date && !isNaN(new Date(itinerary.days[itinerary.days.length - 1].date).getTime()) ? 
                new Date(itinerary.days[itinerary.days.length - 1].date).toLocaleDateString() : 'End Date');
                
            return `${startDate} - ${endDate} • ${itinerary.days.length} days`;
          })()} 
        </Typography>
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
          <Button 
            variant="outlined" 
            sx={{ mr: 2 }}
            onClick={handleEditItinerary}
          >
            Edit Itinerary
          </Button>
          <Button 
            variant="contained" 
            color="primary"
            onClick={handleBookNow}
          >
            Book Now
          </Button>
        </Box>
        
        <Divider sx={{ mb: 4 }} />
        
        {itinerary.days.map((day, dayIndex) => (
          <Box key={dayIndex} sx={{ mb: 4 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Day {dayIndex + 1}: {day.date && !isNaN(new Date(day.date).getTime()) ? 
                new Date(day.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 
                day.day_number ? `Day ${day.day_number}` : `Day ${dayIndex + 1}`}
            </Typography>
            
            <Stepper orientation="vertical">
              {/* Handle the case where activities is an object with morning/afternoon/evening keys */}
              {day.activities && typeof day.activities === 'object' && !Array.isArray(day.activities) ? (
                // For data from ItineraryBuilder
                <>
                  {/* Morning activities */}
                  {day.activities.morning && day.activities.morning.map((activity, actIndex) => (
                    <Step key={`morning-${actIndex}`} active={true} expanded={true}>
                      <StepLabel StepIconComponent={() => <MorningIcon color="warning" />}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                          <Typography variant="subtitle1">{activity.name}</Typography>
                          <Typography variant="body2" color="text.secondary">Morning</Typography>
                        </Box>
                      </StepLabel>
                      <StepContent>
                        <Card variant="outlined" sx={{ mb: 2 }}>
                          <CardContent>
                            <Typography variant="body1">{activity.description}</Typography>
                          </CardContent>
                        </Card>
                      </StepContent>
                    </Step>
                  ))}
                  
                  {/* Afternoon activities */}
                  {day.activities.afternoon && day.activities.afternoon.map((activity, actIndex) => (
                    <Step key={`afternoon-${actIndex}`} active={true} expanded={true}>
                      <StepLabel StepIconComponent={() => <AfternoonIcon color="primary" />}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                          <Typography variant="subtitle1">{activity.name}</Typography>
                          <Typography variant="body2" color="text.secondary">Afternoon</Typography>
                        </Box>
                      </StepLabel>
                      <StepContent>
                        <Card variant="outlined" sx={{ mb: 2 }}>
                          <CardContent>
                            <Typography variant="body1">{activity.description}</Typography>
                          </CardContent>
                        </Card>
                      </StepContent>
                    </Step>
                  ))}
                  
                  {/* Evening activities */}
                  {day.activities.evening && day.activities.evening.map((activity, actIndex) => (
                    <Step key={`evening-${actIndex}`} active={true} expanded={true}>
                      <StepLabel StepIconComponent={() => <EveningIcon color="text.secondary" />}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                          <Typography variant="subtitle1">{activity.name}</Typography>
                          <Typography variant="body2" color="text.secondary">Evening</Typography>
                        </Box>
                      </StepLabel>
                      <StepContent>
                        <Card variant="outlined" sx={{ mb: 2 }}>
                          <CardContent>
                            <Typography variant="body1">{activity.description}</Typography>
                          </CardContent>
                        </Card>
                      </StepContent>
                    </Step>
                  ))}
                </>
              ) : (
                // For array-based activities (from mock data)
                Array.isArray(day.activities) && day.activities.map((activity, actIndex) => (
                  <Step key={actIndex} active={true} expanded={true}>
                    <StepLabel StepIconComponent={() => activity.icon || <Attractions color="primary" />}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                        <Typography variant="subtitle1">{activity.title}</Typography>
                        <Typography variant="body2" color="text.secondary">{activity.time}</Typography>
                      </Box>
                    </StepLabel>
                    <StepContent>
                      <Card variant="outlined" sx={{ mb: 2 }}>
                        <CardContent>
                          <Typography variant="body1">{activity.details}</Typography>
                          
                          {activity.location && (
                            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                              <LocationOn fontSize="small" color="action" />
                              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                                {activity.location}
                              </Typography>
                            </Box>
                          )}
                          
                          {activity.type === 'activity' && activity.time && activity.time.includes(' - ') && (
                            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                              <AccessTime fontSize="small" color="action" />
                              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                                {activity.time.split(' - ')[1] ? 
                                  `${activity.time.split(' - ')[1].split(':')[0] - activity.time.split(' - ')[0].split(':')[0]} hours` : 
                                  'Flexible duration'}
                              </Typography>
                            </Box>
                          )}
                        </CardContent>
                      </Card>
                    </StepContent>
                  </Step>
                ))
              )}
            </Stepper>
          </Box>
        ))}
        
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Button 
            variant="contained" 
            color="primary" 
            size="large"
            onClick={handleBookNow}
          >
            Proceed to Booking
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default ItineraryView;
