const express = require('express');
const cors = require('cors');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client/build')));

// Store active users and their locations
const activeUsers = new Map();
const emergencyAlerts = new Map();

// Socket.IO for real-time features
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // User joins with their info
  socket.on('user-join', (userData) => {
    activeUsers.set(socket.id, {
      ...userData,
      socketId: socket.id,
      lastSeen: new Date()
    });
    console.log(`User ${userData.name} joined`);
  });

  // Location sharing
  socket.on('location-update', (locationData) => {
    const user = activeUsers.get(socket.id);
    if (user) {
      user.location = locationData;
      user.lastSeen = new Date();
      activeUsers.set(socket.id, user);
      
      // Broadcast location to trusted contacts
      if (user.trustedContacts) {
        user.trustedContacts.forEach(contactId => {
          socket.to(contactId).emit('contact-location-update', {
            userId: socket.id,
            name: user.name,
            location: locationData
          });
        });
      }
    }
  });

  // SOS Emergency Alert
  socket.on('sos-alert', (alertData) => {
    const user = activeUsers.get(socket.id);
    if (user) {
      const emergency = {
        id: Date.now().toString(),
        userId: socket.id,
        userName: user.name,
        location: user.location,
        timestamp: new Date(),
        type: alertData.type || 'general',
        message: alertData.message || 'Emergency SOS Alert!'
      };
      
      emergencyAlerts.set(emergency.id, emergency);
      
      // Broadcast to all emergency contacts
      io.emit('emergency-alert', emergency);
      
      console.log('SOS Alert triggered by:', user.name);
    }
  });

  // Safe arrival confirmation
  socket.on('safe-arrival', (data) => {
    const user = activeUsers.get(socket.id);
    if (user && user.trustedContacts) {
      user.trustedContacts.forEach(contactId => {
        socket.to(contactId).emit('safe-arrival-notification', {
          userId: socket.id,
          userName: user.name,
          location: data.location,
          message: 'I have arrived safely!'
        });
      });
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    activeUsers.delete(socket.id);
    console.log('User disconnected:', socket.id);
  });
});

// API Routes

// Emergency contacts management
app.post('/api/emergency-contacts', (req, res) => {
  const { userId, contacts } = req.body;
  // In a real app, save to database
  res.json({ success: true, message: 'Emergency contacts saved' });
});

// Send emergency SMS/Email
app.post('/api/send-emergency-alert', (req, res) => {
  const { contacts, message, location } = req.body;
  
  // Here you would integrate with Twilio for SMS and Nodemailer for email
  console.log('Emergency alert sent to:', contacts);
  
  res.json({ success: true, message: 'Emergency alerts sent successfully' });
});

// Get safe routes (mock data - integrate with Google Maps API)
app.get('/api/safe-routes', (req, res) => {
  const { from, to } = req.query;
  
  // Mock safe route data
  const safeRoutes = [
    {
      id: 1,
      name: 'Well-lit Main Street Route',
      duration: '15 mins',
      distance: '2.3 km',
      safetyScore: 9.2,
      features: ['Well-lit streets', 'CCTV coverage', 'Police patrol area']
    },
    {
      id: 2,
      name: 'Busy Commercial Area Route',
      duration: '18 mins',
      distance: '2.8 km',
      safetyScore: 8.7,
      features: ['High foot traffic', 'Emergency services nearby', 'Safe zones']
    }
  ];
  
  res.json(safeRoutes);
});

// Safety tips
app.get('/api/safety-tips', (req, res) => {
  const safetyTips = [
    {
      id: 1,
      category: 'Personal Safety',
      title: 'Stay Alert in Public',
      content: 'Always be aware of your surroundings and trust your instincts.',
      icon: '👁️'
    },
    {
      id: 2,
      category: 'Digital Safety',
      title: 'Share Location Wisely',
      content: 'Only share your location with trusted contacts and family members.',
      icon: '📱'
    },
    {
      id: 3,
      category: 'Emergency Preparedness',
      title: 'Keep Emergency Contacts Updated',
      content: 'Regularly update your emergency contacts and inform them about your safety app.',
      icon: '📞'
    },
    {
      id: 4,
      category: 'Transportation',
      title: 'Use Verified Transport',
      content: 'Always use verified transportation services and share trip details.',
      icon: '🚗'
    }
  ];
  
  res.json(safetyTips);
});

// Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Women Safety App server running on port ${PORT}`);
});