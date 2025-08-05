import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const HomeScreen = ({ navigation }) => {
  const [currentMood, setCurrentMood] = useState('neutral');
  const [userName] = useState('Alex'); // In a real app, this would come from user data

  const moodEmojis = {
    veryHappy: '😄',
    happy: '😊',
    neutral: '😐',
    sad: '😔',
    verySad: '😢'
  };

  const moodLabels = {
    veryHappy: 'Amazing',
    happy: 'Good',
    neutral: 'Okay',
    sad: 'Not Great',
    verySad: 'Struggling'
  };

  const quickActions = [
    {
      id: 'chat',
      title: 'Talk to AI',
      subtitle: 'Get support anytime',
      icon: 'message-circle',
      color: colors.pastelBlue,
      onPress: () => navigation.navigate('Chat'),
    },
    {
      id: 'affirmation',
      title: 'Daily Affirmation',
      subtitle: 'Positive thoughts for today',
      icon: 'bookmark',
      color: colors.peach,
      onPress: () => navigation.navigate('Affirmation'),
    },
    {
      id: 'tips',
      title: 'Wellness Tips',
      subtitle: 'Self-care guidance',
      icon: 'book-open',
      color: colors.sage,
      onPress: () => navigation.navigate('Tips'),
    },
    {
      id: 'emergency',
      title: 'Need Help Now?',
      subtitle: 'Crisis support resources',
      icon: 'phone-call',
      color: colors.coral,
      onPress: () => navigation.navigate('Emergency'),
    },
  ];

  return (
    <GradientBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>Good morning, {userName}</Text>
          <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })}</Text>
        </View>

        {/* Mood Check-in Card */}
        <Card style={styles.moodCard}>
          <View style={styles.moodHeader}>
            <Text style={styles.moodTitle}>How are you feeling today?</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Mood')}>
              <Icon name="edit-3" size={20} color={colors.pastelBlueDark} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.currentMoodContainer}>
            <Text style={styles.moodEmoji}>{moodEmojis[currentMood]}</Text>
            <View style={styles.moodInfo}>
              <Text style={styles.moodLabel}>You're feeling {moodLabels[currentMood]}</Text>
              <Text style={styles.moodSubtext}>Tap to update your mood</Text>
            </View>
          </View>
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.actionCard, { backgroundColor: action.color }]}
                onPress={action.onPress}
                activeOpacity={0.8}
              >
                <Icon name={action.icon} size={28} color={colors.charcoal} />
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Daily Insight */}
        <Card style={styles.insightCard}>
          <View style={styles.insightHeader}>
            <Icon name="lightbulb" size={24} color={colors.warmGold} />
            <Text style={styles.insightTitle}>Daily Insight</Text>
          </View>
          <Text style={styles.insightText}>
            "Remember, it's okay to have difficult days. What matters is that you're taking steps to care for yourself. You're stronger than you know."
          </Text>
        </Card>

        {/* Recent Activity */}
        <Card style={styles.activityCard}>
          <Text style={styles.sectionTitle}>Your Progress</Text>
          <View style={styles.progressItem}>
            <Icon name="check-circle" size={20} color={colors.successGreen} />
            <Text style={styles.progressText}>Completed mood check-in</Text>
          </View>
          <View style={styles.progressItem}>
            <Icon name="heart" size={20} color={colors.coral} />
            <Text style={styles.progressText}>Read daily affirmation</Text>
          </View>
          <View style={styles.progressItem}>
            <Icon name="message-circle" size={20} color={colors.pastelBlueDark} />
            <Text style={styles.progressText}>Had 2 conversations this week</Text>
          </View>
        </Card>
      </ScrollView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenPadding,
  },
  header: {
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  greeting: {
    fontSize: typography.sizes.h2,
    fontWeight: typography.weights.bold,
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  date: {
    fontSize: typography.sizes.body,
    color: colors.softGray,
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
    fontSize: typography.sizes.h5,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
  },
  currentMoodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  moodEmoji: {
    fontSize: 40,
    marginRight: spacing.md,
  },
  moodInfo: {
    flex: 1,
  },
  moodLabel: {
    fontSize: typography.sizes.body,
    fontWeight: typography.weights.medium,
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  moodSubtext: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
  },
  quickActionsContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.h5,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    padding: spacing.md,
    borderRadius: spacing.borderRadius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...spacing.shadows.light,
  },
  actionTitle: {
    fontSize: typography.sizes.bodySmall,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  actionSubtitle: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    textAlign: 'center',
  },
  insightCard: {
    marginBottom: spacing.lg,
    backgroundColor: colors.cream,
  },
  insightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  insightTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginLeft: spacing.sm,
  },
  insightText: {
    fontSize: typography.sizes.body,
    color: colors.charcoal,
    lineHeight: typography.lineHeights.relaxed * typography.sizes.body,
    fontStyle: 'italic',
  },
  activityCard: {
    marginBottom: spacing.xl,
  },
  progressItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  progressText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
    marginLeft: spacing.sm,
  },
});

export default HomeScreen;