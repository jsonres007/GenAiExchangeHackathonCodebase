import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  Card,
  CardContent,
  CardActions,
  Divider,
  Chip,
  CircularProgress,
  Alert,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  WbSunny as MorningIcon,
  Brightness4 as AfternoonIcon,
  Brightness3 as EveningIcon,
  Hotel as HotelIcon,
  DirectionsCar as TransportIcon,
  Restaurant as FoodIcon,
  Attractions as ActivityIcon,
  Save as SaveIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { saveItinerary as firebaseSaveItinerary } from '../firebase/services';
// Mock API service - replace with actual API calls
const fetchTrip = async (tripId) => {
  // Try to get trip data from localStorage first
  const storedTripData = localStorage.getItem(`trip_${tripId}`);
  
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      if (storedTripData) {
        try {
          const parsedData = JSON.parse(storedTripData);
          resolve(parsedData);
        } catch (e) {
          console.error('Error parsing stored trip data:', e);
          // Fallback to default data
          resolve({
            id: tripId,
            title: 'Weekend in Goa',
            destination: 'Goa, India',
            start_date: '2023-08-15',
            end_date: '2023-08-17',
            budget: 25000,
            travelers: 2,
            status: 'planning'
          });
        }
      } else {
        // Fallback to default data
        resolve({
          id: tripId,
          title: 'Weekend in Goa',
          destination: 'Goa, India',
          start_date: '2023-08-15',
          end_date: '2023-08-17',
          budget: 25000,
          travelers: 2,
          status: 'planning'
        });
      }
    }, 500);
  });
};

const generateItinerary = async (tripId, preferences, tripData) => {
  // Simulate API call to AI service
  return new Promise((resolve) => {
    setTimeout(() => {
      // Use the trip data to generate an appropriate itinerary within budget
      const budget = tripData?.budget || 25000;
      const travelers = tripData?.travelers || 2;
      
      // Adjust activities based on budget
      const isLowBudget = budget < 20000;
      const isMediumBudget = budget >= 20000 && budget < 100000;
      const isHighBudget = budget >= 100000;
      
      // Calculate accommodation cost based on budget
      let accommodationType = isLowBudget ? 'Hostel' : (isMediumBudget ? 'Hotel' : 'Resort');
      let accommodationPricePerNight = isLowBudget ? 1200 : (isMediumBudget ? 4500 : 8000);
      
      // Calculate activities cost based on budget
      let activityPricePerPerson = isLowBudget ? 800 : (isMediumBudget ? 1200 : 2000);
      
      // Calculate transportation cost based on budget
      let transportationType = isLowBudget ? 'Public Transport' : (isMediumBudget ? 'Rental Scooter' : 'Private Driver');
      let transportationPricePerDay = isLowBudget ? 200 : (isMediumBudget ? 400 : 1500);
      
      // Calculate number of nights based on trip dates
      const startDate = tripData?.start_date ? new Date(tripData.start_date) : new Date('2023-08-15');
      const endDate = tripData?.end_date ? new Date(tripData.end_date) : new Date('2023-08-17');
      const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24)) || 2;
      
      // Calculate total costs
      const accommodationTotal = accommodationPricePerNight * nights;
      const transportationTotal = transportationPricePerDay * (nights + 1);
      const activitiesTotal = activityPricePerPerson * travelers * 2; // 2 activities
      
      // Ensure total cost is within budget
      const totalCost = accommodationTotal + transportationTotal + activitiesTotal;
      if (totalCost > budget) {
        // Adjust costs to fit within budget
        const ratio = budget / totalCost;
        accommodationPricePerNight = Math.floor(accommodationPricePerNight * ratio);
        transportationPricePerDay = Math.floor(transportationPricePerDay * ratio);
        activityPricePerPerson = Math.floor(activityPricePerPerson * ratio);
      }
      
      resolve({
        success: true,
        itinerary_id: 'itinerary-123',
        itinerary: {
          id: 'itinerary-123',
          trip_id: tripId,
          title: tripData?.title ? `${tripData.title} Itinerary` : 'AI Generated Itinerary',
          booking_summary: {
            accommodation: {
              name: tripData?.destination ? `${accommodationType} in ${tripData.destination}` : 'Accommodation',
              type: accommodationType,
              price_per_night: accommodationPricePerNight,
              nights: nights,
              total: accommodationPricePerNight * nights
            },
            transportation: {
              type: transportationType,
              price_per_day: transportationPricePerDay,
              days: nights + 1,
              total: transportationPricePerDay * (nights + 1)
            },
            activities: [
              {
                name: 'Sightseeing Tour',
                price_per_person: activityPricePerPerson,
                persons: travelers,
                total: activityPricePerPerson * travelers
              },
              {
                name: 'Cultural Experience',
                price_per_person: activityPricePerPerson,
                persons: travelers,
                total: activityPricePerPerson * travelers
              }
            ],
            total_cost: (accommodationPricePerNight * nights) + 
                       (transportationPricePerDay * (nights + 1)) + 
                       (activityPricePerPerson * travelers * 2)
          },
          days: [
            {
              day_number: '1',
              title: 'Arrival and Beach Exploration',
              activities: {
                morning: [
                  {
                    name: 'Arrival at Goa Airport',
                    description: 'Check-in at hotel and freshen up'
                  },
                  {
                    name: 'Breakfast at local cafe',
                    description: 'Try Goan Poi bread with butter and chai'
                  }
                ],
                afternoon: [
                  {
                    name: 'Visit Calangute Beach',
                    description: 'Relax, swim, and enjoy water sports'
                  },
                  {
                    name: 'Lunch at beach shack',
                    description: 'Fresh seafood and Goan specialties'
                  }
                ],
                evening: [
                  {
                    name: 'Sunset at Baga Beach',
                    description: 'Watch the sunset with drinks'
                  },
                  {
                    name: 'Dinner at Britto\'s',
                    description: 'Famous restaurant with live music'
                  }
                ]
              }
            },
            {
              day_number: '2',
              title: 'Cultural Exploration',
              activities: {
                morning: [
                  {
                    name: 'Breakfast at hotel',
                    description: 'Continental breakfast'
                  },
                  {
                    name: 'Visit Old Goa Churches',
                    description: 'Explore Basilica of Bom Jesus and Se Cathedral'
                  }
                ],
                afternoon: [
                  {
                    name: 'Lunch at Panjim',
                    description: 'Try authentic Goan fish curry and rice'
                  },
                  {
                    name: 'Explore Fontainhas',
                    description: 'Walk through the Latin Quarter with colorful Portuguese houses'
                  }
                ],
                evening: [
                  {
                    name: 'Cruise on Mandovi River',
                    description: 'Enjoy sunset cruise with cultural performances'
                  },
                  {
                    name: 'Dinner at Mum\'s Kitchen',
                    description: 'Traditional Goan cuisine'
                  }
                ]
              }
            },
            {
              day_number: '3',
              title: 'Departure Day',
              activities: {
                morning: [
                  {
                    name: 'Breakfast at hotel',
                    description: 'Enjoy a leisurely breakfast'
                  },
                  {
                    name: 'Last-minute shopping',
                    description: 'Pick up souvenirs at local markets'
                  }
                ],
                afternoon: [
                  {
                    name: 'Lunch at Fisherman\'s Wharf',
                    description: 'Final seafood meal before departure'
                  },
                  {
                    name: 'Check-out and transfer to airport',
                    description: 'Departure from Goa'
                  }
                ],
                evening: []
              }
            }
          ]
        }
      });
    }, 2000);
  });
};


const saveItinerary = async (tripId, itineraryData) => {
  try {
    // Try to use Firebase first
    const firebaseResult = await firebaseSaveItinerary(tripId, itineraryData);
    
    if (firebaseResult.success) {
      return {
        success: true,
        itinerary_id: firebaseResult.itineraryId,
        message: 'Itinerary saved successfully'
      };
    }
    
    // Fallback to mock API call if Firebase fails
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          itinerary_id: itineraryData.id,
          message: 'Itinerary saved successfully (mock data)'
        });
      }, 1000);
    });
  } catch (error) {
    console.error('Error saving itinerary:', error);
    
    // Fallback to mock API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          itinerary_id: itineraryData.id,
          message: 'Itinerary saved successfully (mock data)'
        });
      }, 1000);
    });
  }
};

function ItineraryBuilder() {
  const { currentUser } = useAuth();
  const { tripId } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  
  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [activeDay, setActiveDay] = useState(0);
  
  // Additional preferences for AI generation
  const [preferences, setPreferences] = useState({
    include_local_cuisine: true,
    include_cultural_activities: true,
    include_nature_activities: true,
    include_nightlife: false,
    budget_focus: 'balanced' // 'budget', 'balanced', 'luxury'
  });
  
  useEffect(() => {
    const loadTrip = async () => {
      try {
        setLoading(true);
        const tripData = await fetchTrip(tripId);
        setTrip(tripData);
        setError(null);
      } catch (err) {
        console.error('Error loading trip:', err);
        setError('Failed to load trip details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    loadTrip();
  }, [tripId]);
  
  const handleGenerateItinerary = async () => {
    try {
      setGenerating(true);
      setError(null);
      
      // Pass the trip data to the generateItinerary function
      const result = await generateItinerary(tripId, preferences, trip);
      
      if (result.success) {
        setItinerary(result.itinerary);
      } else {
        setError(result.error || 'Failed to generate itinerary');
      }
    } catch (err) {
      console.error('Error generating itinerary:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setGenerating(false);
    }
  };
  
  const handleSaveItinerary = async () => {
    try {
      setSaving(true);
      setError(null);
      
      const result = await saveItinerary(tripId, itinerary);
      
      if (result.success) {
        // Store the itinerary data in localStorage for use in Checkout
        localStorage.setItem(`itinerary_${result.itinerary_id}`, JSON.stringify(itinerary));
        
        // Pass the complete itinerary data to the next page
        navigate(`/app/trips/${tripId}/itinerary/${result.itinerary_id}`, {
          state: { itineraryData: itinerary }
        });
      } else {
        setError(result.error || 'Failed to save itinerary');
      }
    } catch (err) {
      console.error('Error saving itinerary:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setSaving(false);
    }
  };
  
  const handleTabChange = (event, newValue) => {
    setActiveDay(newValue);
  };
  
  const getActivityIcon = (timeOfDay) => {
    switch (timeOfDay) {
      case 'morning':
        return <MorningIcon />;
      case 'afternoon':
        return <AfternoonIcon />;
      case 'evening':
        return <EveningIcon />;
      default:
        return <ActivityIcon />;
    }
  };
  
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }
  
  if (error) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>
        <Button variant="contained" onClick={() => navigate('/app')}>
          Back to Dashboard
        </Button>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="lg">
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs>
            <Typography variant="h4" component="h1" gutterBottom>
              Create Itinerary
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {trip?.title} • {trip?.destination}
            </Typography>
          </Grid>
          <Grid item>
            {itinerary ? (
              <Button
                variant="contained"
                color="primary"
                onClick={handleSaveItinerary}
                disabled={saving}
                startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
              >
                {saving ? 'Saving...' : 'Save Itinerary'}
              </Button>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleGenerateItinerary}
                disabled={generating}
                startIcon={generating ? <CircularProgress size={20} /> : <RefreshIcon />}
              >
                {generating ? 'Generating...' : 'Generate with AI'}
              </Button>
            )}
          </Grid>
        </Grid>
      </Paper>
      
      {generating ? (
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          minHeight: '50vh',
          textAlign: 'center',
          p: 3
        }}>
          <CircularProgress size={60} sx={{ mb: 3 }} />
          <Typography variant="h5" gutterBottom>
            Creating Your Perfect Itinerary
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
            Our AI is analyzing your preferences, local attractions, weather forecasts, and more to create a personalized itinerary for your trip to {trip?.destination}.
          </Typography>
        </Box>
      ) : itinerary ? (
        <Box>
          <Paper sx={{ mb: 3 }}>
            <Tabs
              value={activeDay}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              sx={{ borderBottom: 1, borderColor: 'divider' }}
            >
              {itinerary.days.map((day, index) => (
                <Tab 
                  key={index} 
                  label={`Day ${day.day_number}`} 
                  id={`itinerary-tab-${index}`}
                  aria-controls={`itinerary-tabpanel-${index}`}
                />
              ))}
            </Tabs>
            
            {itinerary.days.map((day, index) => (
              <Box
                key={index}
                role="tabpanel"
                hidden={activeDay !== index}
                id={`itinerary-tabpanel-${index}`}
                aria-labelledby={`itinerary-tab-${index}`}
                sx={{ p: 3 }}
              >
                {activeDay === index && (
                  <Box>
                    <Typography variant="h5" gutterBottom>
                      Day {day.day_number}: {day.title}
                    </Typography>
                    
                    <Grid container spacing={3}>
                      {/* Morning Activities */}
                      <Grid item xs={12} md={4}>
                        <Card sx={{ height: '100%' }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                              <MorningIcon sx={{ mr: 1, color: 'warning.main' }} />
                              <Typography variant="h6">Morning</Typography>
                            </Box>
                            <List>
                              {day.activities.morning.map((activity, actIndex) => (
                                <ListItem 
                                  key={actIndex}
                                  secondaryAction={
                                    <IconButton edge="end" aria-label="edit">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                  }
                                >
                                  <ListItemText 
                                    primary={activity.name} 
                                    secondary={activity.description} 
                                  />
                                </ListItem>
                              ))}
                            </List>
                          </CardContent>
                          <CardActions>
                            <Button 
                              size="small" 
                              startIcon={<AddIcon />}
                              sx={{ ml: 1 }}
                            >
                              Add Activity
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                      
                      {/* Afternoon Activities */}
                      <Grid item xs={12} md={4}>
                        <Card sx={{ height: '100%' }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                              <AfternoonIcon sx={{ mr: 1, color: 'primary.main' }} />
                              <Typography variant="h6">Afternoon</Typography>
                            </Box>
                            <List>
                              {day.activities.afternoon.map((activity, actIndex) => (
                                <ListItem 
                                  key={actIndex}
                                  secondaryAction={
                                    <IconButton edge="end" aria-label="edit">
                                      <EditIcon fontSize="small" />
                                    </IconButton>
                                  }
                                >
                                  <ListItemText 
                                    primary={activity.name} 
                                    secondary={activity.description} 
                                  />
                                </ListItem>
                              ))}
                            </List>
                          </CardContent>
                          <CardActions>
                            <Button 
                              size="small" 
                              startIcon={<AddIcon />}
                              sx={{ ml: 1 }}
                            >
                              Add Activity
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                      
                      {/* Evening Activities */}
                      <Grid item xs={12} md={4}>
                        <Card sx={{ height: '100%' }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                              <EveningIcon sx={{ mr: 1, color: 'text.secondary' }} />
                              <Typography variant="h6">Evening</Typography>
                            </Box>
                            <List>
                              {day.activities.evening.length > 0 ? (
                                day.activities.evening.map((activity, actIndex) => (
                                  <ListItem 
                                    key={actIndex}
                                    secondaryAction={
                                      <IconButton edge="end" aria-label="edit">
                                        <EditIcon fontSize="small" />
                                      </IconButton>
                                    }
                                  >
                                    <ListItemText 
                                      primary={activity.name} 
                                      secondary={activity.description} 
                                    />
                                  </ListItem>
                                ))
                              ) : (
                                <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                                  No evening activities planned
                                </Typography>
                              )}
                            </List>
                          </CardContent>
                          <CardActions>
                            <Button 
                              size="small" 
                              startIcon={<AddIcon />}
                              sx={{ ml: 1 }}
                            >
                              Add Activity
                            </Button>
                          </CardActions>
                        </Card>
                      </Grid>
                    </Grid>
                  </Box>
                )}
              </Box>
            ))}
          </Paper>
          
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Accommodation Recommendations
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <HotelIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Resort Rio" 
                      secondary="Luxury resort with pool and spa - ₹8,000/night" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <HotelIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Baga Beach Resort" 
                      secondary="Mid-range beachfront hotel - ₹4,500/night" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <HotelIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Zostel Goa" 
                      secondary="Budget-friendly hostel - ₹1,200/night" 
                    />
                  </ListItem>
                </List>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Transportation Options
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <TransportIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Rental Scooter" 
                      secondary="Most convenient for short distances - ₹400/day" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <TransportIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Taxi Services" 
                      secondary="Good for longer trips - ₹1,500-2,500/day" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <TransportIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Local Buses" 
                      secondary="Budget option for getting around - ₹10-50 per trip" 
                    />
                  </ListItem>
                </List>
              </Paper>
            </Grid>
          </Grid>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Button
              variant="outlined"
              onClick={() => navigate(`/app/trips/${tripId}`)}
            >
              Back to Trip Details
            </Button>
            
            <Button
              variant="contained"
              color="primary"
              onClick={handleSaveItinerary}
              disabled={saving}
              startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />}
            >
              {saving ? 'Saving...' : 'Save Itinerary'}
            </Button>
          </Box>
        </Box>
      ) : (
        <Paper sx={{ p: 3 }}>
          <Typography variant="h5" gutterBottom>
            Generate Your Itinerary
          </Typography>
          <Typography paragraph>
            Our AI will create a personalized itinerary for your trip to {trip?.destination} based on your preferences.
            Click the "Generate with AI" button to get started.
          </Typography>
          
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>Additional Preferences</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography paragraph>
                Customize your itinerary generation by selecting additional preferences:
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Include Local Cuisine
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label="Yes" 
                        color={preferences.include_local_cuisine ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_local_cuisine: true})}
                      />
                      <Chip 
                        label="No" 
                        color={!preferences.include_local_cuisine ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_local_cuisine: false})}
                      />
                    </Box>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Include Cultural Activities
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label="Yes" 
                        color={preferences.include_cultural_activities ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_cultural_activities: true})}
                      />
                      <Chip 
                        label="No" 
                        color={!preferences.include_cultural_activities ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_cultural_activities: false})}
                      />
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Include Nature Activities
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label="Yes" 
                        color={preferences.include_nature_activities ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_nature_activities: true})}
                      />
                      <Chip 
                        label="No" 
                        color={!preferences.include_nature_activities ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_nature_activities: false})}
                      />
                    </Box>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" gutterBottom>
                      Include Nightlife
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label="Yes" 
                        color={preferences.include_nightlife ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_nightlife: true})}
                      />
                      <Chip 
                        label="No" 
                        color={!preferences.include_nightlife ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, include_nightlife: false})}
                      />
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <Box>
                    <Typography variant="subtitle2" gutterBottom>
                      Budget Focus
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Chip 
                        label="Budget" 
                        color={preferences.budget_focus === 'budget' ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, budget_focus: 'budget'})}
                      />
                      <Chip 
                        label="Balanced" 
                        color={preferences.budget_focus === 'balanced' ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, budget_focus: 'balanced'})}
                      />
                      <Chip 
                        label="Luxury" 
                        color={preferences.budget_focus === 'luxury' ? "primary" : "default"}
                        onClick={() => setPreferences({...preferences, budget_focus: 'luxury'})}
                      />
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </AccordionDetails>
          </Accordion>
          
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'center' }}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              onClick={handleGenerateItinerary}
              disabled={generating}
              startIcon={generating ? <CircularProgress size={20} /> : null}
            >
              {generating ? 'Generating...' : 'Generate with AI'}
            </Button>
          </Box>
        </Paper>
      )}
    </Container>
  );
}

export default ItineraryBuilder;
