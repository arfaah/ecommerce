# SafeGuard - Women Safety App 🛡️

A comprehensive women safety application with innovative features designed to provide personal security, emergency assistance, and peace of mind.

## ✨ Features

### 🚨 Emergency Features
- **SOS Emergency Button** - One-tap emergency alert system
- **Multiple Alert Types** - General, Police, Medical, Harassment alerts
- **Voice Activation** - Hands-free emergency activation using voice commands
- **Fake Call Feature** - Simulate incoming calls for safety
- **Auto-SOS** - Automatic emergency detection (future feature)

### 📍 Location & Safety
- **Real-time Location Tracking** - GPS-based location sharing
- **Safe Route Finder** - AI-powered safe path recommendations
- **Location Safety Analysis** - Real-time safety scoring of areas
- **Geofencing** - Safe zone alerts and notifications

### 👥 Social Safety Network
- **Emergency Contacts Management** - Organize trusted contacts
- **Real-time Location Sharing** - Share location with trusted contacts
- **Group Safety Features** - Family and friend safety groups
- **Safe Arrival Confirmations** - Notify contacts when you arrive safely

### 🔒 Security & Privacy
- **End-to-End Encryption** - Secure communication
- **Biometric Authentication** - Fingerprint/Face ID support
- **Emergency PIN** - Quick access during emergencies
- **Privacy Controls** - Granular privacy settings

### 📱 Smart Features
- **Offline Mode** - Core features work without internet
- **Smart Notifications** - Context-aware alerts
- **Safety Tips & Resources** - Educational content
- **Multi-language Support** - Accessible to diverse users

## 🏗️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Material-UI** - Beautiful, accessible components
- **Framer Motion** - Smooth animations
- **Socket.IO Client** - Real-time communication
- **Leaflet** - Interactive maps
- **Web Speech API** - Voice recognition

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Socket.IO** - Real-time bidirectional communication
- **MongoDB** - Database (optional)
- **Twilio** - SMS notifications
- **Nodemailer** - Email notifications

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd women-safety-app
```

2. **Install server dependencies**
```bash
npm install
```

3. **Install client dependencies**
```bash
cd client
npm install
cd ..
```

4. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env with your configuration
```

5. **Start the application**
```bash
# Development mode (runs both server and client)
npm run dev

# Or start separately
npm run server  # Backend only
npm run client  # Frontend only
```

6. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/women-safety-app

# Authentication
JWT_SECRET=your-super-secret-jwt-key

# Email (Nodemailer)
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# SMS (Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_PHONE_NUMBER=+1234567890

# Maps & Location
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

### Required API Keys

1. **Twilio** (SMS notifications)
   - Sign up at [twilio.com](https://twilio.com)
   - Get Account SID, Auth Token, and Phone Number

2. **Google Maps** (Location services)
   - Get API key from [Google Cloud Console](https://console.cloud.google.com)
   - Enable Maps JavaScript API and Geocoding API

3. **Email Service** (Email notifications)
   - Gmail: Use App Password
   - Other: Configure SMTP settings

## 📱 Usage Guide

### For Users

1. **Initial Setup**
   - Create profile with basic information
   - Add emergency contacts
   - Configure safety preferences
   - Enable location permissions

2. **Daily Use**
   - Keep app running in background
   - Use SOS button for emergencies
   - Share location when traveling
   - Check safe routes before going out

3. **Emergency Situations**
   - Press SOS button or use voice command
   - App automatically sends alerts to contacts
   - Location is shared in real-time
   - Emergency services can be contacted

### For Developers

#### Project Structure
```
women-safety-app/
├── server.js              # Main server file
├── package.json           # Server dependencies
├── client/                # React frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── hooks/         # Custom hooks
│   └── package.json       # Client dependencies
└── README.md
```

#### API Endpoints
```
GET  /api/safety-tips      # Get safety tips
GET  /api/safe-routes      # Get safe routes
POST /api/emergency-contacts # Save emergency contacts
POST /api/send-emergency-alert # Send emergency alerts
```

#### Socket Events
```javascript
// Client to Server
socket.emit('user-join', userData)
socket.emit('location-update', locationData)
socket.emit('sos-alert', alertData)
socket.emit('safe-arrival', data)

// Server to Client
socket.on('emergency-alert', alertData)
socket.on('contact-location-update', locationData)
socket.on('safe-arrival-notification', data)
```

## 🔐 Security Considerations

- **Data Encryption**: All sensitive data is encrypted
- **Secure Communication**: HTTPS/WSS in production
- **Privacy Protection**: Users control data sharing
- **Emergency Access**: Quick access without full authentication
- **Audit Logging**: Track all emergency activations

## 🌟 Innovative Features

1. **AI-Powered Safety Scoring**
   - Real-time area safety analysis
   - Crowd-sourced safety data
   - Time-based risk assessment

2. **Smart Emergency Detection**
   - Accelerometer-based impact detection
   - Unusual movement pattern analysis
   - Contextual emergency triggers

3. **Social Safety Network**
   - Community-based safety alerts
   - Anonymous incident reporting
   - Safety status sharing

4. **Voice-Activated SOS**
   - Hands-free emergency activation
   - Multiple language support
   - Background voice monitoring

## 📈 Future Enhancements

- [ ] Machine Learning for threat prediction
- [ ] Integration with smart wearables
- [ ] Augmented Reality safety features
- [ ] Blockchain-based incident reporting
- [ ] Integration with law enforcement systems
- [ ] Mental health support features
- [ ] Multi-platform mobile apps (React Native)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support & Emergency

**⚠️ This app is not a replacement for official emergency services!**

In case of immediate danger:
- **USA**: 911
- **UK**: 999
- **EU**: 112
- **India**: 112
- **Australia**: 000

## 👥 Team

Built with ❤️ for women's safety and empowerment.

## 🙏 Acknowledgments

- Thanks to all the safety advocates and organizations working to make the world safer
- Special recognition to the open-source community for the amazing tools and libraries
- Inspired by real stories and experiences of women worldwide

---

**Stay Safe, Stay Connected, Stay Empowered** 🌟