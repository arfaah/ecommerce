# AI Mental Health Assistant

A beautiful, calming mobile app designed to support mental wellness through AI-powered conversations, mood tracking, daily affirmations, and wellness resources.

## 🌸 Design Philosophy

This app embraces a gentle, safe, and inviting design aesthetic with:
- **Calming Color Palette**: Lavender, pastel blue, and soft white tones
- **Rounded Edges & Soft Shadows**: Creating a gentle, non-threatening interface
- **Modern UI Principles**: Clean layouts with mobile-friendly typography and spacing
- **Mindful Interactions**: Smooth animations and thoughtful micro-interactions

## ✨ Features

### 🔐 Authentication & Onboarding
- **Login Screen**: Gentle authentication with social login options
- **Onboarding Flow**: Welcome screens with mental wellness illustrations

### 🏠 Home Dashboard
- **Daily Mood Display**: Shows current mood with beautiful emoji indicators
- **Quick Actions**: Easy access to chat, mood tracking, affirmations, and tips
- **Wellness Tips**: Daily motivational content
- **Emergency Access**: Quick link to crisis support resources

### 💬 AI Chat Interface
- **Conversational Support**: Chat with a compassionate AI assistant
- **Voice Input**: Mic icon for voice-to-text functionality
- **Chat Bubbles**: Beautiful message interface with timestamps
- **AI Avatar**: Friendly heart-based assistant representation
- **Typing Indicators**: Animated typing feedback

### 📊 Mood Tracker
- **Emoji Selection**: Choose from 5 mood states with color coding
- **Slider Input**: Alternative 1-10 mood rating system
- **Notes**: Optional text input for mood context
- **Weekly Chart**: Visual mood trends over time
- **Mood History**: Track patterns and progress

### 🌟 Daily Affirmations
- **Beautiful Typography**: Elegant text presentation with categories
- **Animated Backgrounds**: Subtle floating elements
- **Navigation**: Swipe through different affirmations
- **Favorites**: Heart button to save preferred affirmations
- **Practice Guide**: Step-by-step mindfulness instructions

### 💡 Wellness Tips
- **Categorized Content**: Breathing, mindfulness, anxiety, sleep, stress tips
- **Expandable Cards**: Detailed instructions with step-by-step guides
- **Difficulty Levels**: Beginner to advanced exercises
- **Benefits**: Clear explanation of each technique's advantages
- **Quick Access**: Fast access to emergency breathing exercises

### 🚨 Emergency Help
- **Crisis Hotlines**: 988 Suicide Prevention, Crisis Text Line, 911
- **Support Resources**: NAMI, SAMHSA, Veterans Crisis Line, Trevor Project
- **Coping Strategies**: Immediate techniques for crisis situations
- **Safety Planning**: Resources for creating personal safety plans
- **One-Touch Calling**: Direct integration with phone dialer

## 🎨 Design System

### Color Palette
```javascript
// Primary calming colors
lavender: '#E8E4F3'
pastelBlue: '#B8D4F0'  
softWhite: '#FEFEFE'

// Mood colors
happy: '#FFE066'
calm: '#87CEEB'
sad: '#B0C4DE'
anxious: '#DDA0DD'
excited: '#FFB347'

// Status colors
success: '#4CAF50'
emergency: '#E53E3E'
```

### Typography
- **Mobile-friendly font sizes**: 12px to 36px range
- **Readable line heights**: 1.4 to 1.8 spacing
- **Gentle font weights**: Light to semibold (300-600)

### Spacing & Layout
- **8px grid system**: Consistent spacing throughout
- **Rounded borders**: 8px to 20px radius for gentle edges
- **Soft shadows**: Subtle elevation with low opacity
- **Screen margins**: 20px horizontal, 24px vertical

## 🛠 Technical Stack

- **Framework**: React Native with Expo
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **UI Components**: Custom component library
- **Icons**: Ionicons
- **Gradients**: Expo Linear Gradient
- **Charts**: React Native Chart Kit
- **Animations**: React Native Animated API

## 📱 Screens Overview

1. **LoginScreen** - Authentication with social options
2. **OnboardingScreen** - 4-step welcome flow
3. **HomeScreen** - Dashboard with mood and quick actions
4. **ChatScreen** - AI conversation interface
5. **MoodTrackerScreen** - Emoji/slider mood input with charts
6. **AffirmationsScreen** - Daily positive affirmations
7. **TipsScreen** - Categorized wellness exercises
8. **EmergencyScreen** - Crisis support resources

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Expo CLI
- iOS Simulator or Android Emulator (or physical device)

### Installation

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
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web (for testing)
   npm run web
   ```

## 📁 Project Structure

```
src/
├── components/
│   └── common/
│       ├── Button.js          # Reusable button component
│       └── Card.js            # Card container component
├── constants/
│   ├── colors.js              # Color palette
│   ├── typography.js          # Font styles and sizes
│   └── spacing.js             # Layout spacing and shadows
├── screens/
│   ├── LoginScreen.js         # Authentication
│   ├── OnboardingScreen.js    # Welcome flow
│   ├── HomeScreen.js          # Main dashboard
│   ├── ChatScreen.js          # AI conversation
│   ├── MoodTrackerScreen.js   # Mood logging
│   ├── AffirmationsScreen.js  # Daily affirmations
│   ├── TipsScreen.js          # Wellness exercises
│   └── EmergencyScreen.js     # Crisis resources
App.js                         # Main navigation setup
```

## 🎯 Key Features Implementation

### Gentle Authentication
- Welcoming copy and messaging
- Social login options
- Password visibility toggle
- Smooth transitions

### Calming Color Transitions
- Linear gradients throughout
- Mood-based color coding
- Consistent brand colors
- High contrast for accessibility

### Mindful Interactions
- Smooth animations
- Haptic feedback considerations
- Loading states with gentle messaging
- Error handling with supportive language

### Crisis Support Integration
- Direct phone dialing
- Website linking
- Expandable resource cards
- Safety planning resources

## 🔒 Privacy & Safety

- **No personal data storage**: App focuses on local experience
- **Crisis resources**: Immediate access to professional help
- **Safety planning**: Resources for creating personal safety strategies
- **Disclaimer**: Clear messaging about professional care needs

## 🤝 Contributing

This app is designed to be a supportive tool for mental wellness. When contributing:

1. Maintain the gentle, calming design aesthetic
2. Use inclusive, supportive language
3. Test accessibility features
4. Follow the established design system
5. Consider mental health best practices

## 📄 License

This project is created for educational and wellness support purposes.

## 🙏 Acknowledgments

- Mental health organizations for resource guidance
- Design inspiration from wellness and mindfulness apps
- React Native and Expo communities
- Mental health advocates and professionals

---

**Important Disclaimer**: This app is not a substitute for professional mental health care. If you're experiencing a mental health crisis, please contact emergency services or a mental health professional immediately.

**Crisis Resources**:
- National Suicide Prevention Lifeline: 988
- Crisis Text Line: Text HOME to 741741
- Emergency Services: 911