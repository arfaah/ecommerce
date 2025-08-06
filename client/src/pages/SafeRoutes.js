import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Grid,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Route,
  LocationOn,
  MyLocation,
  DirectionsWalk,
  DirectionsCar,
  Security,
  Warning,
  CheckCircle,
  AccessTime,
  Straighten
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const SafeRoutes = ({ location }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [routes, setRoutes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState(null);

  useEffect(() => {
    if (location) {
      setFrom(`Current Location (${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)})`);
    }
  }, [location]);

  const searchRoutes = async () => {
    if (!from || !to) {
      alert('Please enter both starting point and destination');
      return;
    }

    setLoading(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const mockRoutes = [
        {
          id: 1,
          name: 'Well-lit Main Street Route',
          duration: '15 mins',
          distance: '2.3 km',
          safetyScore: 9.2,
          transportMode: 'walking',
          features: [
            'Well-lit streets',
            'CCTV coverage',
            'Police patrol area',
            'High foot traffic',
            'Emergency services nearby'
          ],
          warnings: [],
          price: 'Free'
        },
        {
          id: 2,
          name: 'Busy Commercial Area Route',
          duration: '18 mins',
          distance: '2.8 km',
          safetyScore: 8.7,
          transportMode: 'walking',
          features: [
            'High foot traffic',
            'Emergency services nearby',
            'Safe zones marked',
            'Good lighting'
          ],
          warnings: ['Construction area - temporary detour'],
          price: 'Free'
        },
        {
          id: 3,
          name: 'Express Taxi Route',
          duration: '8 mins',
          distance: '3.1 km',
          safetyScore: 9.5,
          transportMode: 'car',
          features: [
            'Verified driver',
            'GPS tracked',
            'In-app emergency button',
            'Fastest route'
          ],
          warnings: [],
          price: '$12-15'
        },
        {
          id: 4,
          name: 'Public Transport Route',
          duration: '25 mins',
          distance: '4.2 km',
          safetyScore: 7.8,
          transportMode: 'transit',
          features: [
            'Well-monitored stations',
            'Security cameras',
            'Regular service'
          ],
          warnings: ['Crowded during peak hours', 'Last bus at 11 PM'],
          price: '$2.50'
        }
      ];
      
      setRoutes(mockRoutes);
      setLoading(false);
    }, 1500);
  };

  const getSafetyColor = (score) => {
    if (score >= 9) return '#4caf50';
    if (score >= 8) return '#8bc34a';
    if (score >= 7) return '#ff9800';
    return '#f44336';
  };

  const getSafetyText = (score) => {
    if (score >= 9) return 'Very Safe';
    if (score >= 8) return 'Safe';
    if (score >= 7) return 'Moderately Safe';
    return 'Use Caution';
  };

  const getTransportIcon = (mode) => {
    switch (mode) {
      case 'walking': return <DirectionsWalk />;
      case 'car': return <DirectionsCar />;
      case 'transit': return <Route />;
      default: return <DirectionsWalk />;
    }
  };

  const startNavigation = (route) => {
    // In a real app, this would integrate with maps
    setSelectedRoute(route);
    alert(`Starting navigation for ${route.name}`);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Route sx={{ fontSize: 48, color: '#4caf50', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Safe Route Finder
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Find the safest paths to your destination with real-time safety analysis
          </Typography>
        </Box>

        {/* Route Search */}
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Plan Your Safe Journey
            </Typography>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="From"
                  variant="outlined"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  InputProps={{
                    startAdornment: <MyLocation sx={{ mr: 1, color: '#4caf50' }} />
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  label="To"
                  variant="outlined"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  InputProps={{
                    startAdornment: <LocationOn sx={{ mr: 1, color: '#f44336' }} />
                  }}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={searchRoutes}
                  disabled={loading}
                  sx={{
                    background: 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #2e7d32 0%, #1b5e20 100%)'
                    }
                  }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Find Safe Routes'}
                </Button>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Routes Results */}
        {routes.length > 0 && (
          <Box>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
              Recommended Safe Routes
            </Typography>
            <Grid container spacing={3}>
              {routes.map((route, index) => (
                <Grid item xs={12} md={6} key={route.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      sx={{ 
                        height: '100%',
                        border: selectedRoute?.id === route.id ? '2px solid #4caf50' : 'none',
                        '&:hover': {
                          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                          transform: 'translateY(-2px)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          {getTransportIcon(route.transportMode)}
                          <Typography variant="h6" sx={{ ml: 1, flexGrow: 1 }}>
                            {route.name}
                          </Typography>
                          <Chip
                            label={getSafetyText(route.safetyScore)}
                            sx={{
                              bgcolor: getSafetyColor(route.safetyScore),
                              color: 'white',
                              fontWeight: 'bold'
                            }}
                          />
                        </Box>

                        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <AccessTime sx={{ fontSize: 16, mr: 0.5, color: '#666' }} />
                            <Typography variant="body2" color="text.secondary">
                              {route.duration}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Straighten sx={{ fontSize: 16, mr: 0.5, color: '#666' }} />
                            <Typography variant="body2" color="text.secondary">
                              {route.distance}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Security sx={{ fontSize: 16, mr: 0.5, color: getSafetyColor(route.safetyScore) }} />
                            <Typography variant="body2" color="text.secondary">
                              {route.safetyScore}/10
                            </Typography>
                          </Box>
                        </Box>

                        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold' }}>
                          Safety Features:
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                          {route.features.map((feature, idx) => (
                            <Chip
                              key={idx}
                              label={feature}
                              size="small"
                              icon={<CheckCircle />}
                              sx={{
                                m: 0.5,
                                bgcolor: 'rgba(76, 175, 80, 0.1)',
                                color: '#2e7d32'
                              }}
                            />
                          ))}
                        </Box>

                        {route.warnings.length > 0 && (
                          <Alert severity="warning" sx={{ mb: 2 }}>
                            <Typography variant="body2">
                              {route.warnings.join(', ')}
                            </Typography>
                          </Alert>
                        )}

                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="h6" color="primary" fontWeight="bold">
                            {route.price}
                          </Typography>
                          <Button
                            variant="contained"
                            onClick={() => startNavigation(route)}
                            sx={{
                              background: getSafetyColor(route.safetyScore),
                              '&:hover': {
                                background: getSafetyColor(route.safetyScore),
                                filter: 'brightness(0.9)'
                              }
                            }}
                          >
                            Start Navigation
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* Safety Tips */}
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Route Safety Tips
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <CheckCircle color="success" />
                </ListItemIcon>
                <ListItemText
                  primary="Share Your Route"
                  secondary="Always share your planned route and estimated arrival time with trusted contacts"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircle color="success" />
                </ListItemIcon>
                <ListItemText
                  primary="Stay Alert"
                  secondary="Keep your phone charged and stay aware of your surroundings during travel"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <CheckCircle color="success" />
                </ListItemIcon>
                <ListItemText
                  primary="Trust Your Instincts"
                  secondary="If something doesn't feel right, don't hesitate to change your route or seek help"
                />
              </ListItem>
            </List>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default SafeRoutes;