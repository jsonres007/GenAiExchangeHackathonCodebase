import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Button,
  Stepper,
  Step,
  StepLabel,
  TextField,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Divider,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Alert,
  Card,
  CardContent
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  CreditCard as CreditCardIcon,
  AccountBalance as BankIcon,
  Payment as UPIIcon,
  Check as CheckIcon
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
// Import Firebase services
import { createBooking } from '../firebase/services';

// Mock API service - replace with actual API calls
const fetchTripAndItinerary = async (tripId, itineraryId) => {
  // Try to get trip data from localStorage first
  const storedTripData = localStorage.getItem(`trip_${tripId}`);
  let tripData = null;
  
  if (storedTripData) {
    try {
      tripData = JSON.parse(storedTripData);
    } catch (e) {
      console.error('Error parsing stored trip data:', e);
    }
  }
  
  // Try to get itinerary data from localStorage
  const storedItineraryData = localStorage.getItem(`itinerary_${itineraryId}`);
  let itineraryData = null;
  
  if (storedItineraryData) {
    try {
      itineraryData = JSON.parse(storedItineraryData);
    } catch (e) {
      console.error('Error parsing stored itinerary data:', e);
    }
  }
  
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      // Use stored trip data if available, otherwise use default data
      const trip = tripData || {
        id: tripId,
        title: 'Weekend in Goa',
        destination: 'Goa, India',
        start_date: '2023-08-15',
        end_date: '2023-08-17',
        budget: 25000,
        travelers: 2,
        status: 'planning'
      };
      
      // Use stored itinerary data if available, otherwise use default data
      const itinerary = itineraryData || {
        id: itineraryId || 'itinerary-123',
        trip_id: tripId,
        title: 'AI Generated Itinerary',
        is_finalized: true,
        booking_summary: {
          accommodation: {
            name: 'Baga Beach Resort',
            type: 'Hotel',
            price_per_night: 4500,
            nights: 2,
            total: 9000
          },
          transportation: {
            type: 'Rental Scooter',
            price_per_day: 400,
            days: 3,
            total: 1200
          },
          activities: [
            {
              name: 'Sunset Cruise on Mandovi River',
              price_per_person: 800,
              persons: trip.travelers || 2,
              total: 800 * (trip.travelers || 2)
            },
            {
              name: 'Water Sports Package at Calangute Beach',
              price_per_person: 1200,
              persons: trip.travelers || 2,
              total: 1200 * (trip.travelers || 2)
            }
          ],
          total_cost: 9000 + 1200 + (800 * (trip.travelers || 2)) + (1200 * (trip.travelers || 2))
        }
      };
      
      resolve({ trip, itinerary });
    }, 1000);
  });
};

const createPaymentIntent = async (userId, paymentData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        payment_id: 'pi_mock123',
        client_secret: 'cs_mock123',
        amount: paymentData.amount,
        currency: paymentData.currency
      });
    }, 1000);
  });
};

const confirmPayment = async (userId, paymentData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        payment_id: paymentData.payment_id,
        status: 'succeeded',
        message: 'Payment confirmed successfully'
      });
    }, 1500);
  });
};

const bookItinerary = async (userId, tripId, bookingDetails) => {
  try {
    // Try to use Firebase first
    const firebaseResult = await createBooking(
      userId, 
      tripId, 
      bookingDetails.itinerary_id, 
      {
        payment_id: bookingDetails.payment_id,
        amount: bookingDetails.amount,
        contact_info: bookingDetails.contact_info
      }
    );
    
    if (firebaseResult.success) {
      return {
        success: true,
        booking_reference: firebaseResult.bookingId,
        message: 'Itinerary booked successfully'
      };
    }
    
    // Fallback to mock API call if Firebase fails
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          booking_reference: 'EMT-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
          message: 'Itinerary booked successfully (mock data)'
        });
      }, 1000);
    });
  } catch (error) {
    console.error('Error booking itinerary:', error);
    
    // Fallback to mock API call
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          booking_reference: 'EMT-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
          message: 'Itinerary booked successfully (mock data)'
        });
      }, 1000);
    });
  }
};

function Checkout() {
  const { currentUser } = useAuth();
  const { tripId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  
  const itineraryId = location.state?.itineraryId || null;
  
  const [activeStep, setActiveStep] = useState(0);
  const [tripData, setTripData] = useState(null);
  const [itineraryData, setItineraryData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [paymentId, setPaymentId] = useState(null);
  
  // Form state
  const [contactInfo, setContactInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });
  
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardHolder: '',
    expiryDate: '',
    cvv: ''
  });
  
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchTripAndItinerary(tripId, itineraryId);
        setTripData(data.trip);
        setItineraryData(data.itinerary);
        
        // Pre-fill contact info if user is logged in
        if (currentUser) {
          setContactInfo({
            name: currentUser.displayName || '',
            email: currentUser.email || '',
            phone: ''
          });
        }
        
        setError(null);
      } catch (err) {
        console.error('Error loading data:', err);
        setError('Failed to load trip details. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [tripId, itineraryId, currentUser]);
  
  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };
  
  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };
  
  const handleContactInfoChange = (e) => {
    const { name, value } = e.target;
    setContactInfo({
      ...contactInfo,
      [name]: value
    });
  };
  
  const handlePaymentMethodChange = (e) => {
    setPaymentMethod(e.target.value);
  };
  
  const handleCardDetailsChange = (e) => {
    const { name, value } = e.target;
    setCardDetails({
      ...cardDetails,
      [name]: value
    });
  };
  
  const handleCreatePayment = async () => {
    try {
      setProcessing(true);
      setError(null);
      
      const paymentData = {
        amount: itineraryData.booking_summary.total_cost,
        currency: 'inr',
        trip_id: tripId,
        itinerary_id: itineraryData.id
      };
      
      const result = await createPaymentIntent(currentUser.uid, paymentData);
      
      if (result.success) {
        setPaymentId(result.payment_id);
        handleNext();
      } else {
        setError(result.error || 'Failed to create payment');
      }
    } catch (err) {
      console.error('Error creating payment:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setProcessing(false);
    }
  };
  
  const handleConfirmPayment = async () => {
    try {
      setProcessing(true);
      setError(null);
      
      const paymentData = {
        payment_id: paymentId,
        payment_method: paymentMethod,
        card_details: paymentMethod === 'card' ? cardDetails : null
      };
      
      const result = await confirmPayment(currentUser.uid, paymentData);
      
      if (result.success) {
        // Book the itinerary
        const bookingResult = await bookItinerary(currentUser.uid, tripId, {
          itinerary_id: itineraryData.id,
          payment_id: paymentId
        });
        
        if (bookingResult.success) {
          // Navigate to confirmation page
          navigate(`/app/trips/${tripId}/confirmation`, {
            state: {
              bookingReference: bookingResult.booking_reference
            }
          });
        } else {
          setError(bookingResult.error || 'Failed to book itinerary');
        }
      } else {
        setError(result.error || 'Payment failed');
      }
    } catch (err) {
      console.error('Error confirming payment:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setProcessing(false);
    }
  };
  
  const steps = ['Review Booking', 'Contact Information', 'Payment'];
  
  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Booking Summary
            </Typography>
            
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="subtitle1" gutterBottom>
                  Trip Details
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">
                      Destination:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">
                      {tripData?.destination}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">
                      Dates:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">
                      {new Date(tripData?.start_date).toLocaleDateString()} - {new Date(tripData?.end_date).toLocaleDateString()}
                    </Typography>
                  </Grid>
                  <Grid item xs={4}>
                    <Typography variant="body2" color="text.secondary">
                      Travelers:
                    </Typography>
                  </Grid>
                  <Grid item xs={8}>
                    <Typography variant="body2">
                      {tripData?.travelers}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            
            <Typography variant="subtitle1" gutterBottom>
              Booking Details
            </Typography>
            
            <List>
              <ListItem>
                <ListItemText
                  primary="Accommodation"
                  secondary={`${itineraryData?.booking_summary.accommodation.name} (${itineraryData?.booking_summary.accommodation.type})`}
                />
                <Typography variant="body2">
                  ₹{itineraryData?.booking_summary.accommodation.total.toLocaleString()}
                </Typography>
              </ListItem>
              <Divider />
              <ListItem>
                <ListItemText
                  primary="Transportation"
                  secondary={itineraryData?.booking_summary.transportation.type}
                />
                <Typography variant="body2">
                  ₹{itineraryData?.booking_summary.transportation.total.toLocaleString()}
                </Typography>
              </ListItem>
              <Divider />
              {itineraryData?.booking_summary.activities.map((activity, index) => (
                <React.Fragment key={index}>
                  <ListItem>
                    <ListItemText
                      primary={activity.name}
                      secondary={`${tripData?.travelers} person(s) × ₹${activity.price_per_person.toLocaleString()}`}
                    />
                    <Typography variant="body2">
                      ₹{activity.total.toLocaleString()}
                    </Typography>
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
              <ListItem>
                <ListItemText
                  primary={<Typography variant="subtitle1">Total</Typography>}
                />
                <Typography variant="subtitle1" color="primary">
                  ₹{itineraryData?.booking_summary.total_cost.toLocaleString()}
                </Typography>
              </ListItem>
            </List>
          </Box>
        );
      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Contact Information
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={contactInfo.name}
                  onChange={handleContactInfoChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={contactInfo.email}
                  onChange={handleContactInfoChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  label="Phone Number"
                  name="phone"
                  value={contactInfo.phone}
                  onChange={handleContactInfoChange}
                />
              </Grid>
            </Grid>
          </Box>
        );
      case 2:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Payment Method
            </Typography>
            <FormControl component="fieldset">
              <RadioGroup
                name="paymentMethod"
                value={paymentMethod}
                onChange={handlePaymentMethodChange}
              >
                <Paper sx={{ mb: 2, p: 2, border: paymentMethod === 'card' ? `2px solid ${theme.palette.primary.main}` : 'none' }}>
                  <FormControlLabel
                    value="card"
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <CreditCardIcon sx={{ mr: 1 }} />
                        <Typography>Credit/Debit Card</Typography>
                      </Box>
                    }
                  />
                  
                  {paymentMethod === 'card' && (
                    <Box sx={{ mt: 2, pl: 4 }}>
                      <Grid container spacing={2}>
                        <Grid item xs={12}>
                          <TextField
                            required
                            fullWidth
                            label="Card Number"
                            name="cardNumber"
                            value={cardDetails.cardNumber}
                            onChange={handleCardDetailsChange}
                            placeholder="1234 5678 9012 3456"
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            required
                            fullWidth
                            label="Cardholder Name"
                            name="cardHolder"
                            value={cardDetails.cardHolder}
                            onChange={handleCardDetailsChange}
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            required
                            fullWidth
                            label="Expiry Date"
                            name="expiryDate"
                            value={cardDetails.expiryDate}
                            onChange={handleCardDetailsChange}
                            placeholder="MM/YY"
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            required
                            fullWidth
                            label="CVV"
                            name="cvv"
                            value={cardDetails.cvv}
                            onChange={handleCardDetailsChange}
                            type="password"
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  )}
                </Paper>
                
                <Paper sx={{ mb: 2, p: 2, border: paymentMethod === 'upi' ? `2px solid ${theme.palette.primary.main}` : 'none' }}>
                  <FormControlLabel
                    value="upi"
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <UPIIcon sx={{ mr: 1 }} />
                        <Typography>UPI</Typography>
                      </Box>
                    }
                  />
                  
                  {paymentMethod === 'upi' && (
                    <Box sx={{ mt: 2, pl: 4 }}>
                      <TextField
                        required
                        fullWidth
                        label="UPI ID"
                        placeholder="username@upi"
                      />
                    </Box>
                  )}
                </Paper>
                
                <Paper sx={{ p: 2, border: paymentMethod === 'netbanking' ? `2px solid ${theme.palette.primary.main}` : 'none' }}>
                  <FormControlLabel
                    value="netbanking"
                    control={<Radio />}
                    label={
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <BankIcon sx={{ mr: 1 }} />
                        <Typography>Net Banking</Typography>
                      </Box>
                    }
                  />
                  
                  {paymentMethod === 'netbanking' && (
                    <Box sx={{ mt: 2, pl: 4 }}>
                      <FormControl fullWidth>
                        <TextField
                          select
                          label="Select Bank"
                          SelectProps={{
                            native: true,
                          }}
                        >
                          <option value="">Select a bank</option>
                          <option value="sbi">State Bank of India</option>
                          <option value="hdfc">HDFC Bank</option>
                          <option value="icici">ICICI Bank</option>
                          <option value="axis">Axis Bank</option>
                        </TextField>
                      </FormControl>
                    </Box>
                  )}
                </Paper>
              </RadioGroup>
            </FormControl>
            
            <Box sx={{ mt: 3, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
              <Typography variant="subtitle1" gutterBottom>
                Payment Summary
              </Typography>
              <Grid container>
                <Grid item xs={6}>
                  <Typography variant="body1">Total Amount:</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body1" align="right" fontWeight="bold">
                    ₹{itineraryData?.booking_summary.total_cost.toLocaleString()}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          </Box>
        );
      default:
        return 'Unknown step';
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
        <Button variant="contained" onClick={() => navigate(`/app/trips/${tripId}`)}>
          Back to Trip Details
        </Button>
      </Container>
    );
  }
  
  return (
    <Container maxWidth="md">
      <Paper sx={{ p: 3, my: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Complete Your Booking
        </Typography>
        
        <Stepper activeStep={activeStep} sx={{ pt: 3, pb: 5 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
        
        {getStepContent(activeStep)}
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
          >
            Back
          </Button>
          
          <Box>
            {activeStep === 0 ? (
              <Button
                variant="contained"
                color="primary"
                onClick={handleNext}
              >
                Next
              </Button>
            ) : activeStep === 1 ? (
              <Button
                variant="contained"
                color="primary"
                onClick={handleCreatePayment}
                disabled={processing || !contactInfo.name || !contactInfo.email || !contactInfo.phone}
                startIcon={processing && <CircularProgress size={20} />}
              >
                {processing ? 'Processing...' : 'Proceed to Payment'}
              </Button>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleConfirmPayment}
                disabled={processing || (paymentMethod === 'card' && (!cardDetails.cardNumber || !cardDetails.cardHolder || !cardDetails.expiryDate || !cardDetails.cvv))}
                startIcon={processing ? <CircularProgress size={20} /> : <CheckIcon />}
              >
                {processing ? 'Processing...' : 'Complete Payment'}
              </Button>
            )}
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default Checkout;
