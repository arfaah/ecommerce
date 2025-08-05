# AI Mental Health Assistant - Serenity

A beautiful, calming mobile app designed to support mental wellness through AI-powered conversations, mood tracking, daily affirmations, and emergency resources.

## 🌸 Features

### Core Functionality
- **Onboarding Experience** - Welcoming introduction with mental wellness illustrations
- **AI Chat Interface** - Conversational support with empathetic AI assistant
- **Mood Tracking** - Daily mood logging with emoji selection and weekly analytics
- **Daily Affirmations** - Beautiful typography with animated backgrounds
- **Wellness Tips** - Curated self-care exercises and mental health techniques
- **Emergency Resources** - Quick access to crisis helplines and immediate support

### Design Philosophy
- **Calming Color Palette** - Lavender, pastel blue, and soft white tones
- **Gentle UI Elements** - Rounded edges, soft shadows, and minimal icons
- **Mobile-First Design** - Optimized for touch interactions and readability
- **Accessibility Focused** - Clear typography and intuitive navigation

## 🎨 Design System

### Color Palette
```javascript
Primary Colors:
- Lavender: #E6E6FA
- Pastel Blue: #B8D4F0  
- Soft White: #FEFEFE

Supporting Colors:
- Sage: #C8D5C8
- Peach: #FFE5D9
- Mint: #E8F5E8

Text Colors:
- Charcoal: #2C3E50
- Soft Gray: #7F8C8D
```

### Typography
- **Mobile-friendly font sizes** (12px - 32px)
- **Consistent line heights** (1.2 - 1.8)
- **Readable font weights** (300 - 700)

### Spacing System
- **Base unit**: 4px
- **Consistent spacing** (4px, 8px, 16px, 24px, 32px, 48px, 64px)
- **Rounded corners** (8px, 12px, 16px, 24px)

## 📱 Screen Overview

### 1. Onboarding Screen
- Welcome message and app introduction
- Feature highlights with icons
- Privacy assurance
- Smooth transition to main app

### 2. Home Screen  
- Personalized greeting with current date
- Current mood display with quick edit
- Quick action cards for main features
- Daily insights and progress tracking
- Recent activity summary

### 3. AI Chat Screen
- Conversational interface with chat bubbles
- AI assistant avatar with heart icon
- Text input with mic icon for voice input
- Typing indicators and timestamps
- Empathetic AI responses

### 4. Mood Tracker Screen
- Emoji-based mood selection (5 levels)
- Optional note-taking for context
- Mood intensity visualization
- Weekly mood chart with insights
- Contributing factors selection

### 5. Daily Affirmation Screen
- Beautiful typography with centered layout
- Animated floating elements
- Swipe navigation between affirmations
- Progress indicators
- Share and reminder functionality

### 6. Wellness Tips Screen
- Categorized tips (breathing, mindfulness, exercise, sleep, social)
- Expandable cards with step-by-step instructions
- Difficulty levels and time estimates
- Benefits highlighting
- Save and share functionality

### 7. Emergency Help Screen
- Crisis alert with emergency services contact
- Quick relief actions (breathing, grounding)
- Country-specific helpline numbers
- Call and text functionality
- Additional mental health resources
- Privacy and safety assurances

## 🛠 Technical Stack

### Frontend
- **React Native** - Cross-platform mobile development
- **React Navigation** - Navigation between screens
- **React Native Vector Icons** - Consistent iconography
- **React Native Chart Kit** - Mood tracking visualizations
- **React Native Linear Gradient** - Beautiful gradient backgrounds

### Components Architecture
- **Reusable Components** - Card, Button, GradientBackground
- **Theme System** - Centralized colors, typography, and spacing
- **Screen Components** - Individual screens with focused functionality

### State Management
- **React Hooks** - Local state management
- **Context API Ready** - Scalable for global state

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- React Native development environment
- iOS Simulator / Android Emulator

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-mental-health-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **iOS Setup** (if targeting iOS)
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Run the application**
   ```bash
   # iOS
   npm run ios
   
   # Android  
   npm run android
   
   # Web (Expo)
   npm run web
   ```

## 📦 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.js
│   ├── Card.js
│   └── GradientBackground.js
├── screens/            # Screen components
│   ├── OnboardingScreen.js
│   ├── HomeScreen.js
│   ├── ChatScreen.js
│   ├── MoodTrackerScreen.js
│   ├── AffirmationScreen.js
│   ├── TipsScreen.js
│   └── EmergencyScreen.js
├── theme/              # Design system
│   ├── colors.js
│   ├── typography.js
│   └── spacing.js
└── App.js              # Main app component
```

## 🎯 Key Features Implementation

### Mood Tracking
- 5-level emoji selection system
- Visual mood intensity bars
- Weekly trend analysis with Chart Kit
- Contextual note-taking
- Contributing factors identification

### AI Chat Interface
- Simulated AI responses with empathetic messaging
- Chat bubble design with user/AI distinction
- Typing indicators and timestamps
- Keyboard-aware scrolling
- Message persistence

### Emergency Resources
- Location-based helpline numbers
- One-tap calling and texting
- Quick relief exercises
- Crisis intervention resources
- Privacy-focused design

### Daily Affirmations
- Curated positive affirmations
- Smooth navigation between affirmations
- Animated floating elements
- Progress tracking
- Sharing capabilities

## 🔒 Privacy & Safety

- **Confidential Design** - No personal data storage requirements
- **Crisis Resources** - Immediate access to professional help
- **Safe Interactions** - Empathetic AI responses focused on support
- **Privacy Assurance** - Clear messaging about data protection

## 🌟 Future Enhancements

### Planned Features
- **User Authentication** - Secure login and profile management
- **Data Persistence** - Local storage for mood history and preferences
- **Push Notifications** - Daily affirmation and mood check-in reminders
- **Advanced Analytics** - Deeper mood pattern analysis
- **Customization** - Personalized themes and content
- **Integration** - Connect with healthcare providers and therapists

### Technical Improvements
- **Offline Support** - Core functionality without internet
- **Performance Optimization** - Faster load times and smoother animations
- **Accessibility** - Enhanced screen reader support
- **Testing** - Comprehensive unit and integration tests

## 🤝 Contributing

We welcome contributions to improve the mental health support experience:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## ⚠️ Disclaimer

This app is designed to provide supportive resources and is not a substitute for professional mental health treatment. If you're experiencing a mental health crisis, please contact emergency services or a mental health professional immediately.

## 📞 Crisis Resources

### International
- **International Association for Suicide Prevention**: https://www.iasp.info/resources/Crisis_Centres/
- **Crisis Text Line**: Available in multiple countries

### United States
- **National Suicide Prevention Lifeline**: 988
- **Crisis Text Line**: Text HOME to 741741
- **SAMHSA National Helpline**: 1-800-662-4357

### United Kingdom  
- **Samaritans**: 116 123
- **Crisis Text Line UK**: Text SHOUT to 85258

### Canada
- **Talk Suicide Canada**: 1-833-456-4566
- **Kids Help Phone**: 1-800-668-6868

---

*Built with ❤️ for mental wellness and emotional support*