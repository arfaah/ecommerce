import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const HomeScreen = ({ navigation }) => {
  const [currentMood, setCurrentMood] = useState('calm');
  const [userName] = useState('Sarah');
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const moodEmojis = {
    happy: '😊',
    calm: '😌',
    sad: '😔',
    anxious: '😰',
    excited: '🤗',
  };

  const moodColors = {
    happy: colors.happy,
    calm: colors.calm,
    sad: colors.sad,
    anxious: colors.anxious,
    excited: colors.excited,
  };

  const quickActions = [
    {
      id: 'chat',
      title: 'AI Chat',
      subtitle: 'Talk to your companion',
      icon: 'chatbubbles',
      color: colors.pastelBlue,
      screen: 'Chat',
    },
    {
      id: 'mood',
      title: 'Track Mood',
      subtitle: 'How are you feeling?',
      icon: 'analytics',
      color: colors.lavender,
      screen: 'MoodTracker',
    },
    {
      id: 'affirmations',
      title: 'Affirmations',
      subtitle: 'Daily positive thoughts',
      icon: 'sunny',
      color: colors.peach,
      screen: 'Affirmations',
    },
    {
      id: 'tips',
      title: 'Wellness Tips',
      subtitle: 'Self-care exercises',
      icon: 'leaf',
      color: colors.mintGreen,
      screen: 'Tips',
    },
  ];

  const todaysTip = "Take 5 deep breaths and focus on the present moment. You are exactly where you need to be.";

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const renderQuickAction = (action, index) => (
    <TouchableOpacity
      key={action.id}
      style={styles.quickActionContainer}
      onPress={() => navigation.navigate(action.screen)}
      activeOpacity={0.8}
    >
      <Card style={styles.quickActionCard} shadow="small">
        <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
          <Ionicons name={action.icon} size={24} color={colors.softWhite} />
        </View>
        <Text style={[textStyles.bodySmall, styles.quickActionTitle]}>
          {action.title}
        </Text>
        <Text style={[textStyles.caption, styles.quickActionSubtitle]}>
          {action.subtitle}
        </Text>
      </Card>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.softWhite, colors.lavenderLight]}
        style={styles.gradient}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={[
              styles.animatedContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            {/* Header */}
            <View style={styles.header}>
              <View style={styles.greetingContainer}>
                <Text style={[textStyles.heading, styles.greeting]}>
                  {getGreeting()}, {userName}
                </Text>
                <Text style={[textStyles.body, styles.subGreeting]}>
                  How are you feeling today?
                </Text>
              </View>
              
              <TouchableOpacity style={styles.profileButton}>
                <Ionicons name="person-circle" size={40} color={colors.pastelBlueDark} />
              </TouchableOpacity>
            </View>

            {/* Current Mood Card */}
            <Card style={styles.moodCard} variant="lavender">
              <View style={styles.moodHeader}>
                <Text style={[textStyles.subheading, styles.moodTitle]}>
                  Today's Mood
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('MoodTracker')}
                  style={styles.editMoodButton}
                >
                  <Ionicons name="create" size={20} color={colors.pastelBlueDark} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.moodDisplay}>
                <View style={[styles.moodEmojiContainer, { backgroundColor: moodColors[currentMood] }]}>
                  <Text style={styles.moodEmoji}>{moodEmojis[currentMood]}</Text>
                </View>
                <View style={styles.moodInfo}>
                  <Text style={[textStyles.heading, styles.moodName]}>
                    {currentMood.charAt(0).toUpperCase() + currentMood.slice(1)}
                  </Text>
                  <Text style={[textStyles.bodySmall, styles.moodDescription]}>
                    You're doing great today
                  </Text>
                </View>
              </View>
            </Card>

            {/* Quick Actions */}
            <View style={styles.quickActionsSection}>
              <Text style={[textStyles.subheading, styles.sectionTitle]}>
                Quick Actions
              </Text>
              <View style={styles.quickActionsGrid}>
                {quickActions.map(renderQuickAction)}
              </View>
            </View>

            {/* Daily Tip */}
            <Card style={styles.tipCard} variant="blue">
              <View style={styles.tipHeader}>
                <Ionicons name="bulb" size={24} color={colors.pastelBlueDark} />
                <Text style={[textStyles.subheading, styles.tipTitle]}>
                  Today's Wellness Tip
                </Text>
              </View>
              <Text style={[textStyles.body, styles.tipText]}>
                {todaysTip}
              </Text>
            </Card>

            {/* Emergency Button */}
            <Card style={styles.emergencyCard}>
              <View style={styles.emergencyContent}>
                <View style={styles.emergencyIcon}>
                  <Ionicons name="call" size={24} color={colors.emergency} />
                </View>
                <View style={styles.emergencyText}>
                  <Text style={[textStyles.bodySmall, styles.emergencyTitle]}>
                    Need immediate help?
                  </Text>
                  <Text style={[textStyles.caption, styles.emergencySubtitle]}>
                    Access emergency resources
                  </Text>
                </View>
                <Button
                  title="Get Help"
                  variant="outline"
                  size="small"
                  onPress={() => navigation.navigate('Emergency')}
                  style={styles.emergencyButton}
                />
              </View>
            </Card>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  
  gradient: {
    flex: 1,
  },
  
  scrollContent: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.screenVertical,
  },
  
  animatedContainer: {
    flex: 1,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  
  greetingContainer: {
    flex: 1,
  },
  
  greeting: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  subGreeting: {
    color: colors.mediumGray,
  },
  
  profileButton: {
    padding: spacing.xs,
  },
  
  moodCard: {
    marginBottom: spacing.lg,
  },
  
  moodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  moodTitle: {
    color: colors.darkGray,
  },
  
  editMoodButton: {
    padding: spacing.xs,
  },
  
  moodDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  moodEmojiContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  
  moodEmoji: {
    fontSize: 28,
  },
  
  moodInfo: {
    flex: 1,
  },
  
  moodName: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  moodDescription: {
    color: colors.mediumGray,
  },
  
  quickActionsSection: {
    marginBottom: spacing.lg,
  },
  
  sectionTitle: {
    color: colors.darkGray,
    marginBottom: spacing.md,
  },
  
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  quickActionContainer: {
    width: '48%',
    marginBottom: spacing.md,
  },
  
  quickActionCard: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  
  quickActionTitle: {
    color: colors.darkGray,
    fontWeight: '500',
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  
  quickActionSubtitle: {
    color: colors.mediumGray,
    textAlign: 'center',
  },
  
  tipCard: {
    marginBottom: spacing.lg,
  },
  
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  
  tipTitle: {
    color: colors.darkGray,
    marginLeft: spacing.sm,
  },
  
  tipText: {
    color: colors.mediumGray,
    lineHeight: 22,
    fontStyle: 'italic',
  },
  
  emergencyCard: {
    borderLeftWidth: 4,
    borderLeftColor: colors.emergency,
  },
  
  emergencyContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  emergencyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.softPink,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  
  emergencyText: {
    flex: 1,
  },
  
  emergencyTitle: {
    color: colors.darkGray,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  
  emergencySubtitle: {
    color: colors.mediumGray,
  },
  
  emergencyButton: {
    borderColor: colors.emergency,
  },
});

export default HomeScreen;