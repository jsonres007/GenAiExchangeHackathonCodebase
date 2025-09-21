import React from 'react';
import { 
  Box, 
  Button, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { 
  ExploreOutlined as ExploreIcon,
  PaymentOutlined as PaymentIcon,
  AutoAwesomeOutlined as AIIcon,
  TranslateOutlined as TranslateIcon,
  LocationOnOutlined as LocationIcon,
  EventNoteOutlined as EventIcon
} from '@mui/icons-material';

function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const features = [
    {
      icon: <AIIcon fontSize="large" color="primary" />,
      title: 'AI-Powered Recommendations',
      description: 'Get personalized trip recommendations based on your interests, budget, and travel style.'
    },
    {
      icon: <ExploreIcon fontSize="large" color="primary" />,
      title: 'Dynamic Itineraries',
      description: 'Create flexible itineraries that adapt to weather changes, local events, and your preferences.'
    },
    {
      icon: <PaymentIcon fontSize="large" color="primary" />,
      title: 'Seamless Booking',
      description: 'Book your entire trip with just one click after finalizing your perfect itinerary.'
    },
    {
      icon: <TranslateIcon fontSize="large" color="primary" />,
      title: 'Multilingual Support',
      description: 'Plan your trip in your preferred language with our multilingual interface.'
    },
    {
      icon: <LocationIcon fontSize="large" color="primary" />,
      title: 'Local Insights',
      description: 'Discover hidden gems and authentic experiences with local recommendations.'
    },
    {
      icon: <EventIcon fontSize="large" color="primary" />,
      title: 'Real-time Updates',
      description: 'Stay informed with real-time updates on weather, events, and travel conditions.'
    }
  ];
  
  const destinations = [
    {
      name: 'Goa',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      description: 'Beaches, nightlife, and Portuguese heritage'
    },
    {
      name: 'Rajasthan',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      description: 'Palaces, forts, and desert adventures'
    },
    {
      name: 'Kerala',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      description: 'Backwaters, tea plantations, and Ayurveda'
    },
    {
      name: 'Himalayas',
      image: 'https://images.unsplash.com/photo-1626016752441-a1955cffc797?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      description: 'Mountains, trekking, and spiritual retreats'
    }
  ];
  
  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: 'primary.main',
          color: 'white',
          pt: 8,
          pb: 6,
          borderRadius: { xs: 0, md: '0 0 50px 50px' },
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: 'url(https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.2,
            zIndex: 0
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography
                component="h1"
                variant="h2"
                color="inherit"
                gutterBottom
                sx={{ fontWeight: 700 }}
              >
                Your Dream Trip, Planned by AI
              </Typography>
              <Typography variant="h5" color="inherit" paragraph>
                Personalized travel itineraries tailored to your interests, budget, and preferences.
                Discover, plan, and book your perfect trip with just a few clicks.
              </Typography>
              <Button
                component={RouterLink}
                to="/register"
                variant="contained"
                size="large"
                sx={{
                  mt: 2,
                  bgcolor: 'secondary.main',
                  color: 'white',
                  '&:hover': {
                    bgcolor: 'secondary.dark',
                  },
                  px: 4,
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 600
                }}
              >
                Start Planning
              </Button>
            </Grid>
            <Grid item xs={12} md={6} sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                alt="Travel Planning"
                sx={{
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'cover',
                  borderRadius: 4,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }}
              />
            </Grid>
          </Grid>
        </Container>
      </Box>
      
      {/* Features Section */}
      <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }}>
        <Typography
          component="h2"
          variant="h3"
          align="center"
          color="text.primary"
          gutterBottom
        >
          Why Choose TripPlannerAI?
        </Typography>
        <Typography variant="h6" align="center" color="text.secondary" paragraph>
          Our AI-powered platform makes trip planning effortless and personalized
        </Typography>
        
        <Grid container spacing={4} sx={{ mt: 4 }}>
          {features.map((feature, index) => (
            <Grid item key={index} xs={12} sm={6} md={4}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: 'center', py: 4 }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography gutterBottom variant="h5" component="h3">
                    {feature.title}
                  </Typography>
                  <Typography>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
      
      {/* Destinations Section */}
      <Box sx={{ bgcolor: theme.palette.mode === 'light' ? 'grey.100' : 'grey.900', py: 8 }}>
        <Container maxWidth="lg">
          <Typography
            component="h2"
            variant="h3"
            align="center"
            color="text.primary"
            gutterBottom
          >
            Popular Destinations
          </Typography>
          <Typography variant="h6" align="center" color="text.secondary" paragraph>
            Explore some of India's most beloved travel destinations
          </Typography>
          
          <Grid container spacing={4} sx={{ mt: 4 }}>
            {destinations.map((destination, index) => (
              <Grid item key={index} xs={12} sm={6} md={3}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'scale(1.03)'
                    }
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={destination.image}
                    alt={destination.name}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h5" component="h3">
                      {destination.name}
                    </Typography>
                    <Typography>
                      {destination.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      
      {/* CTA Section */}
      <Container maxWidth="md" sx={{ mt: 8, mb: 8, textAlign: 'center' }}>
        <Typography
          component="h2"
          variant="h3"
          color="text.primary"
          gutterBottom
        >
          Ready to Plan Your Dream Trip?
        </Typography>
        <Typography variant="h6" color="text.secondary" paragraph>
          Join thousands of travelers who have discovered their perfect itinerary with TripPlannerAI.
          Sign up today and start planning your next adventure!
        </Typography>
        <Button
          component={RouterLink}
          to="/register"
          variant="contained"
          size="large"
          sx={{
            mt: 2,
            bgcolor: 'primary.main',
            color: 'white',
            '&:hover': {
              bgcolor: 'primary.dark',
            },
            px: 4,
            py: 1.5,
            borderRadius: 2,
            fontWeight: 600
          }}
        >
          Get Started for Free
        </Button>
      </Container>
    </Box>
  );
}

export default Home;
