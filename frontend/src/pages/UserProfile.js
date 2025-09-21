import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Box, Button, Grid, Paper, 
  TextField, Avatar, Divider, Tabs, Tab, CircularProgress,
  Alert, Card, CardContent, List, ListItem, ListItemText
} from '@mui/material';
import { 
  Person, Edit, Save, Cancel, 
  FlightTakeoff, CreditCard, Notifications 
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const UserProfile = () => {
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [editMode, setEditMode] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [formData, setFormData] = useState({
    displayName: '',
    email: '',
    phone: '',
    address: '',
    preferences: {
      notifications: true,
      newsletter: true,
      travelPreferences: 'Comfort'
    }
  });

  useEffect(() => {
    // In a real app, this would fetch user profile data from an API
    // For now, we'll simulate loading and then set mock data
    const timer = setTimeout(() => {
      try {
        // Mock user profile data
        const mockProfile = {
          uid: currentUser?.uid || 'user123',
          displayName: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+1 (555) 123-4567',
          address: '123 Main St, New York, NY 10001',
          photoURL: 'https://randomuser.me/api/portraits/men/32.jpg',
          createdAt: '2023-01-15',
          preferences: {
            notifications: true,
            newsletter: true,
            travelPreferences: 'Comfort'
          },
          trips: [
            { id: 'trip1', destination: 'Paris, France', date: '2025-10-15', status: 'upcoming' },
            { id: 'trip2', destination: 'Rome, Italy', date: '2024-05-22', status: 'completed' },
            { id: 'trip3', destination: 'Tokyo, Japan', date: '2024-08-10', status: 'completed' }
          ],
          paymentMethods: [
            { id: 'card1', type: 'Visa', last4: '4242', expiry: '05/26' },
            { id: 'card2', type: 'Mastercard', last4: '8888', expiry: '12/25' }
          ]
        };
        
        setUserProfile(mockProfile);
        setFormData({
          displayName: mockProfile.displayName,
          email: mockProfile.email,
          phone: mockProfile.phone,
          address: mockProfile.address,
          preferences: { ...mockProfile.preferences }
        });
        setLoading(false);
      } catch (err) {
        setError("Failed to load user profile");
        setLoading(false);
      }
    }, 1000);
    
    return () => clearTimeout(timer);
  }, [currentUser]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleEditToggle = () => {
    if (editMode) {
      // Reset form data if cancelling
      setFormData({
        displayName: userProfile.displayName,
        email: userProfile.email,
        phone: userProfile.phone,
        address: userProfile.address,
        preferences: { ...userProfile.preferences }
      });
    }
    setEditMode(!editMode);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSaveProfile = () => {
    // In a real app, this would send the updated profile to an API
    setUserProfile({
      ...userProfile,
      displayName: formData.displayName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      preferences: formData.preferences
    });
    setEditMode(false);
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
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Avatar 
            src={userProfile.photoURL} 
            alt={userProfile.displayName}
            sx={{ width: 80, height: 80, mr: 3 }}
          />
          <Box>
            <Typography variant="h4">{userProfile.displayName}</Typography>
            <Typography variant="body2" color="text.secondary">
              Member since {new Date(userProfile.createdAt).toLocaleDateString()}
            </Typography>
          </Box>
          <Box sx={{ ml: 'auto' }}>
            <Button 
              variant={editMode ? "outlined" : "contained"} 
              color={editMode ? "error" : "primary"}
              startIcon={editMode ? <Cancel /> : <Edit />}
              onClick={handleEditToggle}
            >
              {editMode ? "Cancel" : "Edit Profile"}
            </Button>
            {editMode && (
              <Button 
                variant="contained" 
                color="primary"
                startIcon={<Save />}
                onClick={handleSaveProfile}
                sx={{ ml: 2 }}
              >
                Save
              </Button>
            )}
          </Box>
        </Box>
        
        <Divider sx={{ mb: 3 }} />
        
        <Box sx={{ width: '100%' }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange} 
              aria-label="profile tabs"
              centered
            >
              <Tab icon={<Person />} label="Personal Info" />
              <Tab icon={<FlightTakeoff />} label="My Trips" />
              <Tab icon={<CreditCard />} label="Payment Methods" />
              <Tab icon={<Notifications />} label="Preferences" />
            </Tabs>
          </Box>
          
          {/* Personal Info Tab */}
          {tabValue === 0 && (
            <Box sx={{ p: 3 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    name="displayName"
                    value={formData.displayName}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    margin="normal"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    disabled={!editMode}
                    margin="normal"
                  />
                </Grid>
              </Grid>
            </Box>
          )}
          
          {/* My Trips Tab */}
          {tabValue === 1 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>My Trips</Typography>
              <Grid container spacing={2}>
                {userProfile.trips.map((trip) => (
                  <Grid item xs={12} sm={6} md={4} key={trip.id}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="h6">{trip.destination}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(trip.date).toLocaleDateString()}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                          <Typography 
                            variant="caption" 
                            sx={{ 
                              bgcolor: trip.status === 'upcoming' ? 'primary.main' : 'success.main',
                              color: 'white',
                              px: 1,
                              py: 0.5,
                              borderRadius: 1
                            }}
                          >
                            {trip.status.toUpperCase()}
                          </Typography>
                          <Button size="small" color="primary">View</Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
          
          {/* Payment Methods Tab */}
          {tabValue === 2 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Payment Methods</Typography>
              <List>
                {userProfile.paymentMethods.map((method) => (
                  <ListItem 
                    key={method.id}
                    secondaryAction={
                      <Button size="small" color="primary">Edit</Button>
                    }
                    divider
                  >
                    <ListItemText 
                      primary={`${method.type} ending in ${method.last4}`}
                      secondary={`Expires ${method.expiry}`}
                    />
                  </ListItem>
                ))}
              </List>
              <Button 
                variant="outlined" 
                color="primary" 
                sx={{ mt: 2 }}
              >
                Add Payment Method
              </Button>
            </Box>
          )}
          
          {/* Preferences Tab */}
          {tabValue === 3 && (
            <Box sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>Notification Preferences</Typography>
              <List>
                <ListItem divider>
                  <ListItemText 
                    primary="Email Notifications"
                    secondary="Receive updates about your trips and bookings"
                  />
                  <Button 
                    variant={userProfile.preferences.notifications ? "contained" : "outlined"}
                    color="primary"
                    size="small"
                  >
                    {userProfile.preferences.notifications ? "Enabled" : "Disabled"}
                  </Button>
                </ListItem>
                <ListItem divider>
                  <ListItemText 
                    primary="Newsletter"
                    secondary="Receive travel tips and special offers"
                  />
                  <Button 
                    variant={userProfile.preferences.newsletter ? "contained" : "outlined"}
                    color="primary"
                    size="small"
                  >
                    {userProfile.preferences.newsletter ? "Subscribed" : "Unsubscribed"}
                  </Button>
                </ListItem>
                <ListItem>
                  <ListItemText 
                    primary="Travel Preferences"
                    secondary="Your preferred travel style"
                  />
                  <Typography variant="body1" color="primary">
                    {userProfile.preferences.travelPreferences}
                  </Typography>
                </ListItem>
              </List>
            </Box>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default UserProfile;
