import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  Card,
  CardContent,
  Divider,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Alert
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  CheckCircle as CheckCircleIcon,
  Email as EmailIcon,
  Print as PrintIcon,
  Share as ShareIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

// Mock API service - replace with actual API calls
const fetchBookingDetails = async (tripId, bookingReference) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        booking_reference: bookingReference || 'EMT-12345678',
        booking_date: new Date().toISOString(),
        trip: {
          id: tripId,
          title: 'Weekend in Goa',
          destination: 'Goa, India',
          start_date: '2023-08-15',
          end_date: '2023-08-17',
          travelers: 2,
          status: 'booked'
        },
        itinerary: {
          id: 'itinerary-123',
          title: 'AI Generated Itinerary',
          booking_summary: {
            accommodation: {
              name: 'Baga Beach Resort',
              type: 'Hotel',
              address: '123 Beach Road, Baga, Goa 403516',
              check_in: '2023-08-15',
              check_out: '2023-08-17',
              confirmation_number: 'BGA78901',
              total: 9000
            },
            transportation: {
              type: 'Rental Scooter',
              provider: 'GoaWheels',
              pickup_location: 'Baga Beach Resort',
              pickup_date: '2023-08-15',
              return_date: '2023-08-17',
              confirmation_number: 'GW45678',
              total: 1200
            },
            activities: [
              {
                name: 'Sunset Cruise on Mandovi River',
                date: '2023-08-15',
                time: '5:00 PM',
                location: 'Panjim Jetty',
                confirmation_number: 'SC12345',
                total: 1600
              },
              {
                name: 'Water Sports Package at Calangute Beach',
                date: '2023-08-16',
                time: '10:00 AM',
                location: 'Calangute Beach Water Sports Center',
                confirmation_number: 'WS67890',
                total: 2400
              }
            ],
            total_cost: 14200
          }
        },
        payment: {
          id: 'pi_mock123',
          amount: 14200,
          currency: 'inr',
          status: 'succeeded',
          payment_method: 'card',
          last4: '4242'
        },
        contact: {
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+91 9876543210'
        }
      });
    }, 1000);
  });
};

function BookingConfirmation() {
  const { currentUser } = useAuth();
  const { tripId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  
  const bookingReference = location.state?.bookingReference || null;
  
  const [bookingDetails, setBookingDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const loadBookingDetails = async () => {
      try {
        setLoading(true);
        const details = await fetchBookingDetails(tripId, bookingReference);
        setBookingDetails(details);
        setError(null);
      } catch (err) {
        console.error('Error loading booking details:', err);
        setError('Failed to load booking details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    loadBookingDetails();
  }, [tripId, bookingReference]);
  
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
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
    <Container maxWidth="md">
      <Paper sx={{ p: 3, my: 3 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <CheckCircleIcon color="success" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h4" component="h1" gutterBottom>
            Booking Confirmed!
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Your trip to {bookingDetails?.trip.destination} has been successfully booked.
          </Typography>
          <Box sx={{ mt: 2, p: 1, bgcolor: theme.palette.success.light, borderRadius: 1, display: 'inline-block' }}>
            <Typography variant="h6" color="white">
              Booking Reference: {bookingDetails?.booking_reference}
            </Typography>
          </Box>
        </Box>
        
        <Divider sx={{ my: 3 }} />
        
        <Typography variant="h5" gutterBottom>
          Trip Details
        </Typography>
        
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Destination:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.trip.destination}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Travel Dates:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {formatDate(bookingDetails?.trip.start_date)} - {formatDate(bookingDetails?.trip.end_date)}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Travelers:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.trip.travelers} person(s)
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Booking Date:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {formatDate(bookingDetails?.booking_date)}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
        
        <Typography variant="h5" gutterBottom>
          Accommodation
        </Typography>
        
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {bookingDetails?.itinerary.booking_summary.accommodation.name}
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Type:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.itinerary.booking_summary.accommodation.type}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Address:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.itinerary.booking_summary.accommodation.address}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Check-in:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {formatDate(bookingDetails?.itinerary.booking_summary.accommodation.check_in)}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Check-out:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {formatDate(bookingDetails?.itinerary.booking_summary.accommodation.check_out)}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Confirmation #:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.itinerary.booking_summary.accommodation.confirmation_number}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
        
        <Typography variant="h5" gutterBottom>
          Transportation
        </Typography>
        
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {bookingDetails?.itinerary.booking_summary.transportation.type}
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Provider:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.itinerary.booking_summary.transportation.provider}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Pickup Location:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.itinerary.booking_summary.transportation.pickup_location}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Pickup Date:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {formatDate(bookingDetails?.itinerary.booking_summary.transportation.pickup_date)}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Return Date:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {formatDate(bookingDetails?.itinerary.booking_summary.transportation.return_date)}
                </Typography>
              </Grid>
              
              <Grid item xs={4}>
                <Typography variant="body2" color="text.secondary">
                  Confirmation #:
                </Typography>
              </Grid>
              <Grid item xs={8}>
                <Typography variant="body1">
                  {bookingDetails?.itinerary.booking_summary.transportation.confirmation_number}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
        
        <Typography variant="h5" gutterBottom>
          Activities
        </Typography>
        
        {bookingDetails?.itinerary.booking_summary.activities.map((activity, index) => (
          <Card key={index} sx={{ mb: index < bookingDetails.itinerary.booking_summary.activities.length - 1 ? 2 : 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {activity.name}
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Date:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body1">
                    {formatDate(activity.date)}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Time:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body1">
                    {activity.time}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Location:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body1">
                    {activity.location}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Confirmation #:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body1">
                    {activity.confirmation_number}
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        ))}
        
        <Typography variant="h5" gutterBottom>
          Payment Summary
        </Typography>
        
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <List>
              <ListItem>
                <ListItemText primary="Accommodation" />
                <Typography variant="body1">
                  ₹{bookingDetails?.itinerary.booking_summary.accommodation.total.toLocaleString()}
                </Typography>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText primary="Transportation" />
                <Typography variant="body1">
                  ₹{bookingDetails?.itinerary.booking_summary.transportation.total.toLocaleString()}
                </Typography>
              </ListItem>
              <Divider />
              {bookingDetails?.itinerary.booking_summary.activities.map((activity, index) => (
                <React.Fragment key={index}>
                  <ListItem>
                    <ListItemText primary={activity.name} />
                    <Typography variant="body1">
                      ₹{activity.total.toLocaleString()}
                    </Typography>
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
              <ListItem>
                <ListItemText 
                  primary={<Typography variant="subtitle1">Total Amount Paid</Typography>} 
                />
                <Typography variant="subtitle1" color="primary" fontWeight="bold">
                  ₹{bookingDetails?.itinerary.booking_summary.total_cost.toLocaleString()}
                </Typography>
              </ListItem>
            </List>
            
            <Box sx={{ mt: 2, p: 2, bgcolor: theme.palette.grey[100], borderRadius: 1 }}>
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Payment Method:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body1">
                    {bookingDetails?.payment.payment_method === 'card' 
                      ? `Credit/Debit Card (ending in ${bookingDetails?.payment.last4})` 
                      : bookingDetails?.payment.payment_method}
                  </Typography>
                </Grid>
                
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">
                    Payment Status:
                  </Typography>
                </Grid>
                <Grid item xs={8}>
                  <Typography variant="body1" color="success.main" sx={{ textTransform: 'capitalize' }}>
                    {bookingDetails?.payment.status}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>
        
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button
            variant="outlined"
            startIcon={<EmailIcon />}
            onClick={() => {/* Email functionality */}}
          >
            Email Itinerary
          </Button>
          <Button
            variant="outlined"
            startIcon={<PrintIcon />}
            onClick={() => {/* Print functionality */}}
          >
            Print Itinerary
          </Button>
          <Button
            variant="outlined"
            startIcon={<ShareIcon />}
            onClick={() => {/* Share functionality */}}
          >
            Share Itinerary
          </Button>
        </Box>
        
        <Box sx={{ mt: 4, textAlign: 'center' }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => navigate('/app')}
            size="large"
          >
            Back to Dashboard
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default BookingConfirmation;
