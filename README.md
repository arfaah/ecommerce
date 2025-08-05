# AI Mental Health Assistant

A beautiful, calming mobile app designed to support mental wellness through AI-powered assistance, mood tracking, daily affirmations, and emergency resources.

## 🌸 Features

### Core Functionality
- **Login & Authentication** - Secure user authentication with social login options
- **Onboarding Experience** - Gentle introduction to mental wellness features
- **AI Chat Assistant** - Conversational interface with voice input support
- **Mood Tracking** - Emoji-based mood selection with weekly analytics
- **Daily Affirmations** - Beautiful typography with animated backgrounds
- **Wellness Tips** - Categorized self-care exercises and techniques
- **Emergency Support** - Quick access to crisis helplines and resources

### Design Philosophy
- **Calming Color Palette** - Lavender, pastel blue, and soft white tones
- **Gentle UI Elements** - Rounded edges, soft shadows, minimal icons
- **Accessible Typography** - Mobile-friendly font sizes and spacing
- **Smooth Animations** - Subtle transitions that feel safe and inviting

## 🎨 Design System

### Colors
- **Primary**: Lavender (#B19CD9)
- **Secondary**: Pastel Blue (#A8D8EA)
- **Background**: Soft White (#FEFEFE)
- **Accent**: Light Pink (#FFB6C1)
- **Emergency**: Soft Coral (#F1948A)

### Typography
- **Headers**: 32px - 20px with appropriate line heights
- **Body Text**: 16px with 1.5 line height
- **Captions**: 12px for metadata and labels
- **Affirmations**: 24px with extra letter spacing

### Spacing
- **Base Unit**: 4px scaling system
- **Screen Padding**: 20px
- **Card Padding**: 16px
- **Border Radius**: 8px - 20px for different elements

## 📱 Screen Overview

### 1. Login Screen
- Clean authentication form
- Social login options (Google, Apple)
- Toggle between sign in/sign up
- Gradient background with heart logo

### 2. Onboarding Screen
- 4-slide introduction to app features
- Animated illustrations with decorative elements
- Skip option and progress indicators
- Smooth slide transitions

### 3. Home Screen
- Personalized greeting with time-based messages
- Current mood display with quick edit option
- Grid of quick action cards
- Daily inspirational quote
- Emergency help access

### 4. AI Chat Screen
- Conversational interface with chat bubbles
- Voice input with recording animation
- AI assistant avatar and status
- Message timestamps and delivery status
- Supportive, empathetic responses

### 5. Mood Tracker Screen
- 5-point emoji mood scale
- Visual mood slider for fine-tuning
- Optional note-taking (200 character limit)
- Weekly mood chart with insights
- Save functionality with confirmation

### 6. Daily Affirmation Screen
- Full-screen immersive experience
- Rotating affirmations with categories
- Floating animated background elements
- Like and bookmark functionality
- Share and reminder options

### 7. Wellness Tips Screen
- Categorized self-care techniques
- Expandable tip cards with step-by-step instructions
- Difficulty and duration indicators
- Save and share functionality
- Search and filter options

### 8. Emergency Help Screen
- Prominent crisis hotline numbers
- Clear call-to-action buttons
- Expandable resource descriptions
- Safety planning information
- Important disclaimers

## 🛠 Technical Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation v6
- **UI Components**: Custom components with Expo Vector Icons
- **Animations**: React Native Animatable
- **Charts**: React Native Chart Kit
- **Gradients**: Expo Linear Gradient
- **State Management**: React Hooks (useState, useEffect)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd ai-mental-health-assistant
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Run on device/simulator**
   ```bash
   npm run ios     # iOS simulator
   npm run android # Android emulator
   npm run web     # Web browser
   ```

## 🏗 Project Structure

```
src/
├── components/           # Screen components
│   ├── LoginScreen.js
│   ├── OnboardingScreen.js
│   ├── HomeScreen.js
│   ├── ChatScreen.js
│   ├── MoodTrackerScreen.js
│   ├── AffirmationScreen.js
│   ├── TipsScreen.js
│   └── EmergencyScreen.js
├── theme/               # Design system
│   ├── colors.js
│   ├── typography.js
│   └── spacing.js
└── assets/             # Images and icons
```

## 🎯 Key Features Implemented

### Accessibility
- High contrast color ratios
- Mobile-friendly touch targets (minimum 44px)
- Screen reader compatible text
- Clear visual hierarchy

### User Experience
- Intuitive navigation flow
- Consistent interaction patterns
- Gentle feedback and animations
- Emergency resources always accessible

### Mental Health Focus
- Non-judgmental language and tone
- Privacy-conscious design
- Crisis support prominently featured
- Positive reinforcement through affirmations

## 🔒 Privacy & Security

- No personal data collection without consent
- Local storage for mood tracking data
- Secure authentication flows
- Clear privacy disclaimers
- Emergency contacts don't require app login

## 🚀 Future Enhancements

- Push notifications for daily affirmations
- Advanced mood analytics and insights
- Therapist connection features
- Group support communities
- Meditation and breathing exercises
- Customizable affirmation categories
- Offline mode support
- Multi-language support

## 📞 Emergency Resources

The app includes quick access to:
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- SAMHSA National Helpline: 1-800-662-4357
- Emergency Services: 911

**Important**: This app is not a substitute for professional medical advice, diagnosis, or treatment. If you are experiencing a mental health emergency, please contact emergency services or a mental health professional immediately.

## 🤝 Contributing

This is a design prototype showcasing modern mobile UI/UX principles for mental health applications. The focus is on creating a safe, welcoming, and supportive digital environment.

## 📄 License

This project is created for educational and demonstration purposes, showcasing best practices in mental health app design.

---

*Built with ❤️ for mental wellness and accessibility*