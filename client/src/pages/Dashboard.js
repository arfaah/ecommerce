import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  LinearProgress,
  Alert,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  LocationOn,
  Security,
  Phone,
  Route,
  Warning,
  CheckCircle,
  Emergency,
  Visibility,
  Shield,
  LocalPolice,
  LocalHospital,
  Close,
  MyLocation
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { 
  isLocationSafe, 
  getLocationName, 
  getNearbyEmergencyServices,
  formatLocation 
} from '../services/locationService';

const Dashboard = ({ user, location, onEmergency, socket }) => {
  const [locationName, setLocationName] = useState('Getting location...');
  const [safetyInfo, setSafetyInfo] = useState(null);
  const [nearbyServices, setNearbyServices] = useState([]);
  const [emergencyServicesDialog, setEmergencyServicesDialog] = useState(false);
  const [recentAlerts, setRecentAlerts] = useState([]);

  useEffect(() => {
    if (location) {
      updateLocationInfo();
      updateSafetyInfo();
      updateNearbyServices();
    }
  }, [location]);

  useEffect(() => {
    if (socket) {
      socket.on('emergency-alert', (alert) => {
        setRecentAlerts(prev => [alert, ...prev.slice(0, 4)]);
      });

      return () => {
        socket.off('emergency-alert');
      };
    }
  }, [socket]);

  const updateLocationInfo = async () => {
    if (location) {
      try {
        const { address } = await getLocationName(location.latitude, location.longitude);
        setLocationName(address);
      } catch (error) {
        setLocationName('Unknown location');
      }
    }
  };

  const updateSafetyInfo = () => {
    if (location) {
      const safety = isLocationSafe(location.latitude, location.longitude);
      setSafetyInfo(safety);
    }
  };

  const updateNearbyServices = async () => {
    if (location) {
      try {
        const services = await getNearbyEmergencyServices(location.latitude, location.longitude);
        setNearbyServices(services);
      } catch (error) {
        console.error('Error fetching nearby services:', error);
      }
    }
  };

  const getSafetyColor = (score) => {
    if (score >= 8) return '#4caf50';
    if (score >= 6) return '#ff9800';
    return '#f44336';
  };

  const getSafetyText = (score) => {
    if (score >= 8) return 'Very Safe';
    if (score >= 6) return 'Moderately Safe';
    return 'Use Caution';
  };

  const quickActions = [
    {
      title: 'Emergency SOS',
      description: 'Send immediate alert to contacts',
      icon: <Emergency />,
      color: '#f44336',
      action: () => onEmergency('general', 'Quick emergency alert from dashboard!')
    },
    {
      title: 'Share Location',
      description: 'Send current location to trusted contacts',
      icon: <LocationOn />,
      color: '#2196f3',
      action: () => shareLocation()
    },
    {
      title: 'Fake Call',
      description: 'Simulate incoming call for safety',
      icon: <Phone />,
      color: '#9c27b0',
      action: () => onEmergency('fake-call')
    },
    {
      title: 'Safe Route',
      description: 'Find safest path to destination',
      icon: <Route />,
      color: '#4caf50',
      action: () => window.location.href = '/safe-routes'
    }
  ];

  const shareLocation = () => {
    if (location && navigator.share) {
      navigator.share({
        title: 'My Current Location',
        text: `I'm currently at: ${locationName}`,
        url: `https://maps.google.com/?q=${location.latitude},${location.longitude}`
      }).catch(err => console.error('Error sharing:', err));
    } else {
      // Fallback: copy to clipboard
      const locationUrl = `https://maps.google.com/?q=${location?.latitude},${location?.longitude}`;
      navigator.clipboard?.writeText(locationUrl);
      alert('Location copied to clipboard!');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Welcome Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#333' }}>
            Welcome back, {user.name.split(' ')[0]}! 👋
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Stay safe and connected with your personal safety companion.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Location Status Card */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <LocationOn sx={{ mr: 1 }} />
                  <Typography variant="h6">Current Location</Typography>
                </Box>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {locationName}
                </Typography>
                {location && (
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    {formatLocation(location.latitude, location.longitude)}
                  </Typography>
                )}
                <Box sx={{ mt: 2 }}>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<MyLocation />}
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
                    }}
                    onClick={shareLocation}
                  >
                    Share Location
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Safety Status Card */}
          <Grid item xs={12} md={6}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Shield sx={{ mr: 1, color: safetyInfo ? getSafetyColor(safetyInfo.safetyScore) : '#9e9e9e' }} />
                  <Typography variant="h6">Safety Status</Typography>
                </Box>
                {safetyInfo ? (
                  <>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Chip
                        label={getSafetyText(safetyInfo.safetyScore)}
                        sx={{ 
                          bgcolor: getSafetyColor(safetyInfo.safetyScore),
                          color: 'white',
                          mr: 1
                        }}
                      />
                      <Typography variant="body2">
                        Score: {safetyInfo.safetyScore.toFixed(1)}/10
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={safetyInfo.safetyScore * 10}
                      sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: 'rgba(0,0,0,0.1)',
                        '& .MuiLinearProgress-bar': {
                          bgcolor: getSafetyColor(safetyInfo.safetyScore),
                          borderRadius: 4
                        }
                      }}
                    />
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                      {safetyInfo.zone}
                    </Typography>
                  </>
                ) : (
                  <Typography variant="body2" color="text.secondary">
                    Analyzing location safety...
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12}>
            <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mt: 2 }}>
              Quick Actions
            </Typography>
            <Grid container spacing={2}>
              {quickActions.map((action, index) => (
                <Grid item xs={6} md={3} key={index}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card 
                      sx={{ 
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          boxShadow: '0 8px 25px rgba(0,0,0,0.15)'
                        }
                      }}
                      onClick={action.action}
                    >
                      <CardContent sx={{ textAlign: 'center', py: 3 }}>
                        <Box
                          sx={{
                            width: 60,
                            height: 60,
                            borderRadius: '50%',
                            bgcolor: action.color,
                            color: 'white',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mx: 'auto',
                            mb: 2
                          }}
                        >
                          {action.icon}
                        </Box>
                        <Typography variant="h6" gutterBottom sx={{ fontSize: '1rem' }}>
                          {action.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {action.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Emergency Services */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <LocalPolice sx={{ mr: 1, color: '#2196f3' }} />
                    <Typography variant="h6">Emergency Services</Typography>
                  </Box>
                  <Button
                    size="small"
                    onClick={() => setEmergencyServicesDialog(true)}
                  >
                    View All
                  </Button>
                </Box>
                {nearbyServices.slice(0, 3).map((service, index) => (
                  <Box
                    key={service.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: 1,
                      borderBottom: index < 2 ? '1px solid #eee' : 'none'
                    }}
                  >
                    <Box sx={{ mr: 2 }}>
                      {service.type === 'Police Station' && <LocalPolice color="primary" />}
                      {service.type === 'Hospital' && <LocalHospital color="error" />}
                      {service.type === 'Fire Station' && <Warning color="warning" />}
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" fontWeight="medium">
                        {service.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {service.distance} km away
                      </Typography>
                    </Box>
                    <IconButton size="small" href={`tel:${service.phone}`}>
                      <Phone />
                    </IconButton>
                  </Box>
                ))}
              </CardContent>
            </Card>
          </Grid>

          {/* Recent Activity */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Visibility sx={{ mr: 1, color: '#ff9800' }} />
                  <Typography variant="h6">Recent Activity</Typography>
                </Box>
                {recentAlerts.length > 0 ? (
                  recentAlerts.map((alert, index) => (
                    <Alert
                      key={alert.id}
                      severity="warning"
                      sx={{ mb: 1 }}
                    >
                      <Typography variant="body2">
                        {alert.message} from {alert.userName}
                      </Typography>
                      <Typography variant="caption">
                        {new Date(alert.timestamp).toLocaleTimeString()}
                      </Typography>
                    </Alert>
                  ))
                ) : (
                  <Box sx={{ textAlign: 'center', py: 3 }}>
                    <CheckCircle sx={{ fontSize: 48, color: '#4caf50', mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      All clear! No recent alerts.
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Emergency Services Dialog */}
        <Dialog
          open={emergencyServicesDialog}
          onClose={() => setEmergencyServicesDialog(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography variant="h6">Nearby Emergency Services</Typography>
              <IconButton onClick={() => setEmergencyServicesDialog(false)}>
                <Close />
              </IconButton>
            </Box>
          </DialogTitle>
          <DialogContent>
            <List>
              {nearbyServices.map((service) => (
                <ListItem key={service.id} divider>
                  <ListItemIcon>
                    {service.type === 'Police Station' && <LocalPolice color="primary" />}
                    {service.type === 'Hospital' && <LocalHospital color="error" />}
                    {service.type === 'Fire Station' && <Warning color="warning" />}
                  </ListItemIcon>
                  <ListItemText
                    primary={service.name}
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {service.address}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {service.distance} km away • {service.isOpen24h ? '24/7' : 'Limited hours'}
                        </Typography>
                      </Box>
                    }
                  />
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Phone />}
                    href={`tel:${service.phone}`}
                    sx={{ ml: 1 }}
                  >
                    Call
                  </Button>
                </ListItem>
              ))}
            </List>
          </DialogContent>
        </Dialog>
      </motion.div>
    </Container>
  );
};

export default Dashboard;