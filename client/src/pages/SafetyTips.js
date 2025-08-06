import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Tabs,
  Tab,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Chip,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert
} from '@mui/material';
import {
  Tips,
  Security,
  Phone,
  DirectionsWalk,
  Home,
  Work,
  School,
  LocalTaxi,
  ExpandMore,
  CheckCircle,
  Warning,
  Info,
  Lightbulb
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const SafetyTips = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const [safetyTips, setSafetyTips] = useState([]);

  useEffect(() => {
    // Fetch safety tips from API
    fetch('/api/safety-tips')
      .then(res => res.json())
      .then(data => setSafetyTips(data))
      .catch(err => console.error('Error fetching safety tips:', err));
  }, []);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const tipCategories = [
    {
      id: 'personal',
      label: 'Personal Safety',
      icon: <Security />,
      color: '#e91e63',
      tips: [
        {
          title: 'Trust Your Instincts',
          content: 'If something feels wrong, it probably is. Trust your gut feeling and remove yourself from the situation.',
          priority: 'high'
        },
        {
          title: 'Stay Alert and Aware',
          content: 'Keep your head up, avoid distractions like phones or headphones when walking alone.',
          priority: 'high'
        },
        {
          title: 'Carry Emergency Whistle',
          content: 'A loud whistle can attract attention and potentially deter attackers.',
          priority: 'medium'
        },
        {
          title: 'Learn Basic Self-Defense',
          content: 'Take a self-defense class to learn basic techniques for protecting yourself.',
          priority: 'medium'
        }
      ]
    },
    {
      id: 'digital',
      label: 'Digital Safety',
      icon: <Phone />,
      color: '#2196f3',
      tips: [
        {
          title: 'Share Location Wisely',
          content: 'Only share your location with trusted contacts. Avoid posting real-time locations on social media.',
          priority: 'high'
        },
        {
          title: 'Use Safety Apps',
          content: 'Install and configure safety apps that can alert contacts or authorities in emergencies.',
          priority: 'high'
        },
        {
          title: 'Keep Phone Charged',
          content: 'Always ensure your phone has sufficient battery. Carry a portable charger when possible.',
          priority: 'medium'
        },
        {
          title: 'Emergency Contacts Setup',
          content: 'Set up emergency contacts in your phone and make sure they know they are your emergency contacts.',
          priority: 'high'
        }
      ]
    },
    {
      id: 'travel',
      label: 'Travel Safety',
      icon: <DirectionsWalk />,
      color: '#4caf50',
      tips: [
        {
          title: 'Plan Your Route',
          content: 'Always plan your route in advance and share it with someone you trust.',
          priority: 'high'
        },
        {
          title: 'Use Well-Lit Paths',
          content: 'Stick to well-lit, populated areas, especially when traveling alone at night.',
          priority: 'high'
        },
        {
          title: 'Vary Your Routine',
          content: 'Change your routes and schedules regularly to avoid predictable patterns.',
          priority: 'medium'
        },
        {
          title: 'Stay Connected',
          content: 'Check in with friends or family at regular intervals during your journey.',
          priority: 'medium'
        }
      ]
    },
    {
      id: 'transportation',
      label: 'Transportation',
      icon: <LocalTaxi />,
      color: '#ff9800',
      tips: [
        {
          title: 'Verify Ride Details',
          content: 'Always verify the driver, vehicle, and license plate before getting into any ride.',
          priority: 'high'
        },
        {
          title: 'Sit Behind the Driver',
          content: 'In taxis or ride-shares, sit behind the driver for better control of the situation.',
          priority: 'medium'
        },
        {
          title: 'Share Trip Details',
          content: 'Share your trip details with trusted contacts through ride-sharing apps.',
          priority: 'high'
        },
        {
          title: 'Keep Cash for Emergency',
          content: 'Always carry some cash for emergency transportation if electronic payments fail.',
          priority: 'low'
        }
      ]
    }
  ];

  const emergencyNumbers = [
    { country: 'United States', number: '911', services: 'Police, Fire, Medical' },
    { country: 'United Kingdom', number: '999', services: 'Emergency Services' },
    { country: 'European Union', number: '112', services: 'Emergency Services' },
    { country: 'Australia', number: '000', services: 'Police, Fire, Ambulance' },
    { country: 'India', number: '112', services: 'Emergency Services' },
    { country: 'Canada', number: '911', services: 'Emergency Services' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#f44336';
      case 'medium': return '#ff9800';
      case 'low': return '#4caf50';
      default: return '#9e9e9e';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return <Warning />;
      case 'medium': return <Info />;
      case 'low': return <Lightbulb />;
      default: return <CheckCircle />;
    }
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
          <Tips sx={{ fontSize: 48, color: '#ff9800', mb: 2 }} />
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            Safety Tips & Resources
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Essential safety information to help you stay protected in various situations
          </Typography>
        </Box>

        {/* Emergency Alert */}
        <Alert severity="error" sx={{ mb: 3 }}>
          <Typography variant="subtitle1" fontWeight="bold">
            🚨 In case of immediate danger, call emergency services: 911
          </Typography>
          <Typography variant="body2">
            Your safety is the top priority. Don't hesitate to call for help when needed.
          </Typography>
        </Alert>

        {/* Category Tabs */}
        <Card sx={{ mb: 3 }}>
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                minHeight: 72,
                textTransform: 'none'
              }
            }}
          >
            {tipCategories.map((category, index) => (
              <Tab
                key={category.id}
                icon={category.icon}
                label={category.label}
                sx={{ 
                  color: selectedTab === index ? category.color : 'inherit',
                  '&.Mui-selected': {
                    color: category.color
                  }
                }}
              />
            ))}
          </Tabs>
        </Card>

        {/* Tips Content */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  {tipCategories[selectedTab].icon}
                  <Typography variant="h5" sx={{ ml: 1, fontWeight: 'bold', color: tipCategories[selectedTab].color }}>
                    {tipCategories[selectedTab].label}
                  </Typography>
                </Box>

                {tipCategories[selectedTab].tips.map((tip, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Accordion sx={{ mb: 2 }}>
                      <AccordionSummary expandIcon={<ExpandMore />}>
                        <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                            {getPriorityIcon(tip.priority)}
                            <Typography variant="h6" sx={{ ml: 1 }}>
                              {tip.title}
                            </Typography>
                          </Box>
                          <Chip
                            label={tip.priority}
                            size="small"
                            sx={{
                              bgcolor: getPriorityColor(tip.priority),
                              color: 'white',
                              textTransform: 'capitalize'
                            }}
                          />
                        </Box>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography variant="body1" color="text.secondary">
                          {tip.content}
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  </motion.div>
                ))}
              </CardContent>
            </Card>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={4}>
            {/* Emergency Numbers */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ color: '#f44336', fontWeight: 'bold' }}>
                  🚨 Emergency Numbers
                </Typography>
                <List dense>
                  {emergencyNumbers.map((emergency, index) => (
                    <ListItem key={index} divider>
                      <ListItemText
                        primary={
                          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                            <Typography variant="body2" fontWeight="medium">
                              {emergency.country}
                            </Typography>
                            <Typography variant="h6" color="error" fontWeight="bold">
                              {emergency.number}
                            </Typography>
                          </Box>
                        }
                        secondary={emergency.services}
                      />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Quick Safety Actions
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    sx={{ bgcolor: '#f44336', '&:hover': { bgcolor: '#d32f2f' } }}
                    startIcon={<Phone />}
                  >
                    Test Emergency Contacts
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Security />}
                  >
                    Review Safety Settings
                  </Button>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Tips />}
                  >
                    Safety Checklist
                  </Button>
                </Box>
              </CardContent>
            </Card>

            {/* Safety Score */}
            <Card>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Your Safety Score
                </Typography>
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: '#4caf50',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: 2
                  }}
                >
                  <Typography variant="h4" fontWeight="bold">
                    85
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Great! You're following most safety practices.
                </Typography>
                <Button size="small" variant="outlined">
                  Improve Score
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Additional Resources */}
        <Card sx={{ mt: 4 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
              Additional Safety Resources
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <School sx={{ fontSize: 48, color: '#2196f3', mb: 1 }} />
                  <Typography variant="h6" gutterBottom>
                    Safety Training
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Find local self-defense and safety training classes
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Phone sx={{ fontSize: 48, color: '#4caf50', mb: 1 }} />
                  <Typography variant="h6" gutterBottom>
                    Safety Apps
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Recommended apps for personal safety and emergency alerts
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} md={4}>
                <Box sx={{ textAlign: 'center', p: 2 }}>
                  <Security sx={{ fontSize: 48, color: '#ff9800', mb: 1 }} />
                  <Typography variant="h6" gutterBottom>
                    Safety Products
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Personal safety devices and tools for protection
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default SafetyTips;