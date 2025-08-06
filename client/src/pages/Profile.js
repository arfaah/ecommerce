import React, { useState } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Box,
  Grid,
  Avatar,
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Chip
} from '@mui/material';
import {
  Person,
  Edit,
  Security,
  Notifications,
  LocationOn,
  Phone,
  Email,
  Save,
  Settings,
  Shield,
  VolumeUp,
  Vibration,
  Brightness6
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Profile = ({ user, setUser }) => {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    phone: user.phone,
    email: user.email
  });
  const [settings, setSettings] = useState({
    locationSharing: true,
    emergencyAlerts: true,
    voiceActivation: false,
    soundAlerts: true,
    vibrationAlerts: true,
    darkMode: false,
    autoSOS: false,
    shareWithContacts: true
  });
  const [alert, setAlert] = useState({ show: false, message: '', severity: 'success' });

  const handleSave = () => {
    setUser({ ...user, ...formData });
    setEditing(false);
    showAlert('Profile updated successfully!', 'success');
  };

  const handleSettingChange = (setting) => (event) => {
    setSettings({
      ...settings,
      [setting]: event.target.checked
    });
    showAlert(`${setting} ${event.target.checked ? 'enabled' : 'disabled'}`, 'info');
  };

  const showAlert = (message, severity) => {
    setAlert({ show: true, message, severity });
    setTimeout(() => setAlert({ show: false, message: '', severity: 'success' }), 3000);
  };

  const securityFeatures = [
    {
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      enabled: false,
      icon: <Security />
    },
    {
      title: 'Emergency PIN',
      description: 'Set up a PIN for quick emergency access',
      enabled: true,
      icon: <Shield />
    },
    {
      title: 'Biometric Lock',
      description: 'Use fingerprint or face recognition',
      enabled: true,
      icon: <Person />
    }
  ];

  return (
    <Container maxWidth="md" sx={{ py: 3 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Avatar
            sx={{
              width: 80,
              height: 80,
              bgcolor: '#e91e63',
              fontSize: '2rem',
              mx: 'auto',
              mb: 2
            }}
          >
            {user.name.charAt(0)}
          </Avatar>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
            {user.name}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your profile and safety preferences
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {/* Profile Information */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                    Profile Information
                  </Typography>
                  <Button
                    startIcon={editing ? <Save /> : <Edit />}
                    onClick={editing ? handleSave : () => setEditing(true)}
                    variant={editing ? 'contained' : 'outlined'}
                  >
                    {editing ? 'Save' : 'Edit'}
                  </Button>
                </Box>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      disabled={!editing}
                      InputProps={{
                        startAdornment: <Person sx={{ mr: 1, color: '#666' }} />
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      disabled={!editing}
                      InputProps={{
                        startAdornment: <Phone sx={{ mr: 1, color: '#666' }} />
                      }}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      disabled={!editing}
                      InputProps={{
                        startAdornment: <Email sx={{ mr: 1, color: '#666' }} />
                      }}
                    />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Safety Settings */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Safety Settings
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <LocationOn />
                    </ListItemIcon>
                    <ListItemText
                      primary="Location Sharing"
                      secondary="Share your location with emergency contacts"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.locationSharing}
                          onChange={handleSettingChange('locationSharing')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon>
                      <Notifications />
                    </ListItemIcon>
                    <ListItemText
                      primary="Emergency Alerts"
                      secondary="Receive emergency notifications from contacts"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.emergencyAlerts}
                          onChange={handleSettingChange('emergencyAlerts')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon>
                      <VolumeUp />
                    </ListItemIcon>
                    <ListItemText
                      primary="Voice Activation"
                      secondary="Enable voice commands for emergency"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.voiceActivation}
                          onChange={handleSettingChange('voiceActivation')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon>
                      <Shield />
                    </ListItemIcon>
                    <ListItemText
                      primary="Auto SOS"
                      secondary="Automatically send SOS if phone detects impact"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.autoSOS}
                          onChange={handleSettingChange('autoSOS')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Notification Settings */}
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Notification Settings
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <VolumeUp />
                    </ListItemIcon>
                    <ListItemText
                      primary="Sound Alerts"
                      secondary="Play sound for emergency alerts"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.soundAlerts}
                          onChange={handleSettingChange('soundAlerts')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon>
                      <Vibration />
                    </ListItemIcon>
                    <ListItemText
                      primary="Vibration Alerts"
                      secondary="Vibrate phone for emergency alerts"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.vibrationAlerts}
                          onChange={handleSettingChange('vibrationAlerts')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon>
                      <Brightness6 />
                    </ListItemIcon>
                    <ListItemText
                      primary="Dark Mode"
                      secondary="Use dark theme for the app"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.darkMode}
                          onChange={handleSettingChange('darkMode')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                  <Divider />
                  <ListItem>
                    <ListItemIcon>
                      <Person />
                    </ListItemIcon>
                    <ListItemText
                      primary="Share with Contacts"
                      secondary="Allow contacts to see your safety status"
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={settings.shareWithContacts}
                          onChange={handleSettingChange('shareWithContacts')}
                        />
                      }
                      label=""
                    />
                  </ListItem>
                </List>
              </CardContent>
            </Card>
          </Grid>

          {/* Security Features */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Security Features
                </Typography>
                <Grid container spacing={2}>
                  {securityFeatures.map((feature, index) => (
                    <Grid item xs={12} md={4} key={index}>
                      <Card variant="outlined" sx={{ height: '100%' }}>
                        <CardContent sx={{ textAlign: 'center' }}>
                          <Box sx={{ color: '#e91e63', mb: 1 }}>
                            {feature.icon}
                          </Box>
                          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                            {feature.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {feature.description}
                          </Typography>
                          <Chip
                            label={feature.enabled ? 'Enabled' : 'Disabled'}
                            color={feature.enabled ? 'success' : 'default'}
                            size="small"
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* Account Actions */}
          <Grid item xs={12}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                  Account Actions
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button variant="outlined" startIcon={<Settings />}>
                    Advanced Settings
                  </Button>
                  <Button variant="outlined" startIcon={<Security />}>
                    Privacy Settings
                  </Button>
                  <Button variant="outlined" color="warning">
                    Export Data
                  </Button>
                  <Button variant="outlined" color="error">
                    Delete Account
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Alert */}
        {alert.show && (
          <Alert
            severity={alert.severity}
            sx={{
              position: 'fixed',
              top: 90,
              right: 16,
              zIndex: 1400
            }}
          >
            {alert.message}
          </Alert>
        )}
      </motion.div>
    </Container>
  );
};

export default Profile;