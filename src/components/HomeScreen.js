import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [currentMood, setCurrentMood] = useState('good');
  const [userName] = useState('Sarah');

  const moodEmojis = {
    excellent: { emoji: '😊', label: 'Excellent', color: colors.mood.excellent },
    good: { emoji: '🙂', label: 'Good', color: colors.mood.good },
    neutral: { emoji: '😐', label: 'Okay', color: colors.mood.neutral },
    low: { emoji: '😔', label: 'Low', color: colors.mood.low },
    poor: { emoji: '😢', label: 'Difficult', color: colors.mood.poor }
  };

  const quickActions = [
    {
      id: 'chat',
      title: 'AI Chat',
      subtitle: 'Talk to your assistant',
      icon: 'chatbubble-ellipses',
      color: colors.secondary,
      screen: 'Chat'
    },
    {
      id: 'mood',
      title: 'Mood Tracker',
      subtitle: 'Log your feelings',
      icon: 'analytics',
      color: colors.primary,
      screen: 'MoodTracker'
    },
    {
      id: 'affirmations',
      title: 'Daily Affirmation',
      subtitle: 'Positive thoughts',
      icon: 'heart',
      color: colors.accent,
      screen: 'Affirmation'
    },
    {
      id: 'tips',
      title: 'Wellness Tips',
      subtitle: 'Self-care guidance',
      icon: 'bulb',
      color: colors.success,
      screen: 'Tips'
    }
  ];

  const emergencyActions = [
    {
      title: 'Emergency Help',
      subtitle: 'Get immediate support',
      icon: 'medical',
      color: colors.error,
      screen: 'Emergency'
    }
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={colors.gradients.primary}
        style={styles.gradient}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>{getGreeting()},</Text>
              <Text style={styles.userName}>{userName}</Text>
            </View>
            <TouchableOpacity style={styles.profileButton}>
              <View style={styles.profileIcon}>
                <Ionicons name="person" size={24} color={colors.primary} />
              </View>
            </TouchableOpacity>
          </View>

          {/* Current Mood Card */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={200}
            style={styles.moodCard}
          >
            <LinearGradient
              colors={[colors.background, colors.surfaceLight]}
              style={styles.moodCardGradient}
            >
              <View style={styles.moodHeader}>
                <Text style={styles.moodTitle}>How are you feeling today?</Text>
                <TouchableOpacity 
                  onPress={() => navigation.navigate('MoodTracker')}
                  style={styles.editMoodButton}
                >
                  <Ionicons name="create-outline" size={20} color={colors.primary} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.currentMoodContainer}>
                <View style={[styles.moodEmojiContainer, { backgroundColor: moodEmojis[currentMood].color }]}>
                  <Text style={styles.moodEmoji}>{moodEmojis[currentMood].emoji}</Text>
                </View>
                <View style={styles.moodTextContainer}>
                  <Text style={styles.currentMoodLabel}>{moodEmojis[currentMood].label}</Text>
                  <Text style={styles.moodSubtext}>Keep up the good work!</Text>
                </View>
              </View>
            </LinearGradient>
          </Animatable.View>

          {/* Quick Actions */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={400}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionsGrid}>
              {quickActions.map((action, index) => (
                <TouchableOpacity
                  key={action.id}
                  style={styles.actionCard}
                  onPress={() => navigation.navigate(action.screen)}
                >
                  <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                    <Ionicons name={action.icon} size={24} color={colors.background} />
                  </View>
                  <Text style={styles.actionTitle}>{action.title}</Text>
                  <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animatable.View>

          {/* Today's Quote */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={600}
            style={styles.quoteCard}
          >
            <LinearGradient
              colors={colors.gradients.warm}
              style={styles.quoteCardGradient}
            >
              <Ionicons name="format-quote" size={24} color={colors.background} style={styles.quoteIcon} />
              <Text style={styles.quoteText}>
                "You are stronger than you think and more capable than you imagine."
              </Text>
              <Text style={styles.quoteAuthor}>Daily Inspiration</Text>
            </LinearGradient>
          </Animatable.View>

          {/* Emergency Section */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={800}
            style={styles.emergencySection}
          >
            <Text style={styles.emergencyTitle}>Need Immediate Support?</Text>
            {emergencyActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={styles.emergencyCard}
                onPress={() => navigation.navigate(action.screen)}
              >
                <View style={[styles.emergencyIcon, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon} size={24} color={colors.background} />
                </View>
                <View style={styles.emergencyTextContainer}>
                  <Text style={styles.emergencyActionTitle}>{action.title}</Text>
                  <Text style={styles.emergencyActionSubtitle}>{action.subtitle}</Text>
                </View>
                <Ionicons name="arrow-forward" size={20} color={colors.textLight} />
              </TouchableOpacity>
            ))}
          </Animatable.View>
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
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: spacing.md,
    marginBottom: spacing.xl,
  },
  greeting: {
    ...typography.styles.body,
    color: colors.textSecondary,
  },
  userName: {
    ...typography.styles.h2,
    color: colors.text,
  },
  profileButton: {
    padding: spacing.sm,
  },
  profileIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    ...spacing.shadow.small,
  },
  moodCard: {
    marginBottom: spacing.xl,
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadow.medium,
  },
  moodCardGradient: {
    padding: spacing.lg,
    borderRadius: spacing.borderRadius.lg,
  },
  moodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  moodTitle: {
    ...typography.styles.h4,
    color: colors.text,
  },
  editMoodButton: {
    padding: spacing.sm,
  },
  currentMoodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmojiContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  moodEmoji: {
    fontSize: 28,
  },
  moodTextContainer: {
    flex: 1,
  },
  currentMoodLabel: {
    ...typography.styles.h4,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  moodSubtext: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.styles.h3,
    color: colors.text,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - spacing.screenPadding * 2 - spacing.md) / 2,
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...spacing.shadow.small,
  },
  actionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  actionTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  actionSubtitle: {
    ...typography.styles.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  quoteCard: {
    marginBottom: spacing.xl,
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadow.medium,
  },
  quoteCardGradient: {
    padding: spacing.lg,
    borderRadius: spacing.borderRadius.lg,
    alignItems: 'center',
  },
  quoteIcon: {
    marginBottom: spacing.sm,
  },
  quoteText: {
    ...typography.styles.affirmation,
    color: colors.background,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  quoteAuthor: {
    ...typography.styles.caption,
    color: colors.background,
    opacity: 0.8,
  },
  emergencySection: {
    marginBottom: spacing.lg,
  },
  emergencyTitle: {
    ...typography.styles.h4,
    color: colors.text,
    marginBottom: spacing.md,
  },
  emergencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    ...spacing.shadow.small,
  },
  emergencyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  emergencyTextContainer: {
    flex: 1,
  },
  emergencyActionTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.xs,
  },
  emergencyActionSubtitle: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
  },
});

export default HomeScreen;