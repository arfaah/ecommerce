import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// Import screens
import LoginScreen from './src/screens/LoginScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import ChatScreen from './src/screens/ChatScreen';
import MoodTrackerScreen from './src/screens/MoodTrackerScreen';
import AffirmationsScreen from './src/screens/AffirmationsScreen';
import TipsScreen from './src/screens/TipsScreen';
import EmergencyScreen from './src/screens/EmergencyScreen';

// Import constants
import colors from './src/constants/colors';
import { textStyles } from './src/constants/typography';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator for main app screens
const MainTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Chat') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'MoodTracker') {
            iconName = focused ? 'analytics' : 'analytics-outline';
          } else if (route.name === 'Affirmations') {
            iconName = focused ? 'sunny' : 'sunny-outline';
          } else if (route.name === 'Tips') {
            iconName = focused ? 'leaf' : 'leaf-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.pastelBlueDark,
        tabBarInactiveTintColor: colors.mediumGray,
        tabBarStyle: {
          backgroundColor: colors.softWhite,
          borderTopWidth: 1,
          borderTopColor: colors.softGray,
          paddingTop: 8,
          paddingBottom: 8,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
          marginTop: 4,
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{
          tabBarLabel: 'Chat',
        }}
      />
      <Tab.Screen 
        name="MoodTracker" 
        component={MoodTrackerScreen}
        options={{
          tabBarLabel: 'Mood',
        }}
      />
      <Tab.Screen 
        name="Affirmations" 
        component={AffirmationsScreen}
        options={{
          tabBarLabel: 'Affirmations',
        }}
      />
      <Tab.Screen 
        name="Tips" 
        component={TipsScreen}
        options={{
          tabBarLabel: 'Tips',
        }}
      />
    </Tab.Navigator>
  );
};

// Main Stack Navigator
const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: colors.softWhite },
        cardStyleInterpolator: ({ current, layouts }) => {
          return {
            cardStyle: {
              transform: [
                {
                  translateX: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [layouts.screen.width, 0],
                  }),
                },
              ],
            },
          };
        },
      }}
    >
      {/* Authentication Flow */}
      <Stack.Screen 
        name="Login" 
        component={LoginScreen}
        options={{
          animationEnabled: false,
        }}
      />
      
      <Stack.Screen 
        name="Onboarding" 
        component={OnboardingScreen}
        options={{
          gestureEnabled: false,
        }}
      />
      
      {/* Main App Flow */}
      <Stack.Screen 
        name="MainTabs" 
        component={MainTabNavigator}
        options={{
          gestureEnabled: false,
        }}
      />
      
      {/* Individual Screens (accessible from tabs) */}
      <Stack.Screen 
        name="Home" 
        component={HomeScreen}
        options={{
          title: 'Home',
        }}
      />
      
      <Stack.Screen 
        name="Chat" 
        component={ChatScreen}
        options={{
          title: 'AI Chat',
        }}
      />
      
      <Stack.Screen 
        name="MoodTracker" 
        component={MoodTrackerScreen}
        options={{
          title: 'Mood Tracker',
        }}
      />
      
      <Stack.Screen 
        name="Affirmations" 
        component={AffirmationsScreen}
        options={{
          title: 'Daily Affirmations',
        }}
      />
      
      <Stack.Screen 
        name="Tips" 
        component={TipsScreen}
        options={{
          title: 'Wellness Tips',
        }}
      />
      
      <Stack.Screen 
        name="Emergency" 
        component={EmergencyScreen}
        options={{
          title: 'Emergency Help',
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" backgroundColor={colors.softWhite} />
      <AppNavigator />
    </NavigationContainer>
  );
}