import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import io from 'socket.io-client';

// Components
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import EmergencyContacts from './pages/EmergencyContacts';
import SafeRoutes from './pages/SafeRoutes';
import SafetyTips from './pages/SafetyTips';
import Profile from './pages/Profile';
import SOSButton from './components/SOSButton';
import LocationTracker from './components/LocationTracker';
import VoiceActivation from './components/VoiceActivation';

// Services
import { getUserLocation } from './services/locationService';

const theme = createTheme({
  palette: {
    primary: {
      main: '#e91e63',
      light: '#f06292',
      dark: '#ad1457',
    },
    secondary: {
      main: '#667eea',
      light: '#9c88ff',
      dark: '#3f51b5',
    },
    background: {
      default: '#f5f5f5',
      paper: '#ffffff',
    },
  },
  typography: {
    fontFamily: 'Poppins, Arial, sans-serif',
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  const [socket, setSocket] = useState(null);
  const [user, setUser] = useState({
    name: 'Sarah Johnson',
    phone: '+1234567890',
    email: 'sarah@example.com',
    emergencyContacts: []
  });
  const [location, setLocation] = useState(null);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);

    // Join user to socket
    newSocket.emit('user-join', user);

    // Get user location
    getUserLocation()
      .then(coords => {
        setLocation(coords);
        // Send location update
        newSocket.emit('location-update', coords);
      })
      .catch(err => console.error('Location error:', err));

    // Listen for online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Cleanup
    return () => {
      newSocket.close();
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Update location periodically
  useEffect(() => {
    const locationInterval = setInterval(() => {
      if (socket) {
        getUserLocation()
          .then(coords => {
            setLocation(coords);
            socket.emit('location-update', coords);
          })
          .catch(err => console.error('Location update error:', err));
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(locationInterval);
  }, [socket]);

  const handleEmergency = (alertType = 'general', customMessage = '') => {
    if (socket) {
      socket.emit('sos-alert', {
        type: alertType,
        message: customMessage || 'Emergency SOS Alert!',
        location: location
      });
    }

    // Also send to emergency contacts via API
    if (user.emergencyContacts.length > 0) {
      fetch('/api/send-emergency-alert', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contacts: user.emergencyContacts,
          message: customMessage || `Emergency Alert from ${user.name}!`,
          location: location
        }),
      }).catch(err => console.error('Emergency alert error:', err));
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <div className="App">
          {/* Online/Offline indicator */}
          {!isOnline && (
            <div style={{
              backgroundColor: '#f44336',
              color: 'white',
              padding: '8px',
              textAlign: 'center',
              fontSize: '14px'
            }}>
              You are offline. Some features may not work properly.
            </div>
          )}

          <Navbar user={user} />
          
          <Routes>
            <Route path="/" element={
              <Dashboard 
                user={user} 
                location={location} 
                onEmergency={handleEmergency}
                socket={socket}
              />
            } />
            <Route path="/emergency-contacts" element={
              <EmergencyContacts 
                user={user} 
                setUser={setUser}
              />
            } />
            <Route path="/safe-routes" element={
              <SafeRoutes location={location} />
            } />
            <Route path="/safety-tips" element={<SafetyTips />} />
            <Route path="/profile" element={
              <Profile 
                user={user} 
                setUser={setUser}
              />
            } />
          </Routes>

          {/* Floating SOS Button */}
          <SOSButton onEmergency={handleEmergency} />

          {/* Location Tracker */}
          <LocationTracker 
            socket={socket} 
            location={location}
            setLocation={setLocation}
          />

          {/* Voice Activation */}
          <VoiceActivation onEmergency={handleEmergency} />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;