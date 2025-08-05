import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width, height } = Dimensions.get('window');

const AffirmationScreen = ({ navigation }) => {
  const [currentAffirmation, setCurrentAffirmation] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const affirmations = [
    {
      text: "You are stronger than you think and more capable than you imagine.",
      author: "Daily Wellness",
      category: "Strength"
    },
    {
      text: "Every breath you take is a step towards healing and peace.",
      author: "Mindful Moments",
      category: "Healing"
    },
    {
      text: "Your feelings are valid, your journey is unique, and your progress matters.",
      author: "Self-Compassion",
      category: "Validation"
    },
    {
      text: "Today, I choose to be kind to myself and embrace my imperfections.",
      author: "Self-Love",
      category: "Acceptance"
    },
    {
      text: "I am worthy of love, happiness, and all the good things life has to offer.",
      author: "Worth & Value",
      category: "Self-Worth"
    },
    {
      text: "My mental health journey is a testament to my courage and resilience.",
      author: "Courage",
      category: "Resilience"
    }
  ];

  const nextAffirmation = () => {
    setCurrentAffirmation((prev) => (prev + 1) % affirmations.length);
    setIsLiked(false);
  };

  const previousAffirmation = () => {
    setCurrentAffirmation((prev) => (prev - 1 + affirmations.length) % affirmations.length);
    setIsLiked(false);
  };

  const toggleLike = () => {
    setIsLiked(!isLiked);
  };

  const shareAffirmation = () => {
    // In a real app, you would implement sharing functionality
    console.log('Sharing affirmation:', affirmations[currentAffirmation].text);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={colors.gradients.warm}
        style={styles.gradient}
      >
        {/* Floating Decorative Elements */}
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          duration={3000}
          style={[styles.floatingElement, styles.element1]}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          duration={4000}
          delay={1000}
          style={[styles.floatingElement, styles.element2]}
        />
        <Animatable.View
          animation="pulse"
          iterationCount="infinite"
          duration={5000}
          delay={2000}
          style={[styles.floatingElement, styles.element3]}
        />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={colors.background} />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Daily Affirmation</Text>
          
          <TouchableOpacity onPress={shareAffirmation} style={styles.shareButton}>
            <Ionicons name="share-outline" size={24} color={colors.background} />
          </TouchableOpacity>
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          {/* Category Badge */}
          <Animatable.View
            key={`category-${currentAffirmation}`}
            animation="fadeInDown"
            duration={800}
            style={styles.categoryBadge}
          >
            <Text style={styles.categoryText}>
              {affirmations[currentAffirmation].category}
            </Text>
          </Animatable.View>

          {/* Affirmation Text */}
          <Animatable.View
            key={`text-${currentAffirmation}`}
            animation="fadeInUp"
            duration={1000}
            delay={200}
            style={styles.affirmationContainer}
          >
            <View style={styles.quoteIcon}>
              <Ionicons name="format-quote" size={32} color={colors.background} />
            </View>
            
            <Text style={styles.affirmationText}>
              {affirmations[currentAffirmation].text}
            </Text>
            
            <Text style={styles.affirmationAuthor}>
              — {affirmations[currentAffirmation].author}
            </Text>
          </Animatable.View>

          {/* Action Buttons */}
          <Animatable.View
            animation="fadeInUp"
            duration={800}
            delay={600}
            style={styles.actionButtons}
          >
            <TouchableOpacity 
              onPress={toggleLike}
              style={[styles.actionButton, isLiked && styles.likedButton]}
            >
              <Ionicons 
                name={isLiked ? "heart" : "heart-outline"} 
                size={24} 
                color={isLiked ? colors.error : colors.background} 
              />
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionButton}>
              <Ionicons name="bookmark-outline" size={24} color={colors.background} />
            </TouchableOpacity>
          </Animatable.View>
        </View>

        {/* Navigation */}
        <View style={styles.navigation}>
          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            {affirmations.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.progressDot,
                  currentAffirmation === index && styles.activeProgressDot
                ]}
              />
            ))}
          </View>

          {/* Navigation Buttons */}
          <View style={styles.navigationButtons}>
            <TouchableOpacity 
              onPress={previousAffirmation}
              style={styles.navButton}
            >
              <Ionicons name="arrow-back" size={24} color={colors.background} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={nextAffirmation}
              style={styles.navButton}
            >
              <Ionicons name="arrow-forward" size={24} color={colors.background} />
            </TouchableOpacity>
          </View>

          {/* Daily Reminder */}
          <TouchableOpacity style={styles.reminderButton}>
            <View style={styles.reminderContent}>
              <Ionicons name="notifications-outline" size={20} color={colors.background} />
              <Text style={styles.reminderText}>Set Daily Reminder</Text>
            </View>
          </TouchableOpacity>
        </View>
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
  floatingElement: {
    position: 'absolute',
    borderRadius: spacing.borderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  element1: {
    width: 100,
    height: 100,
    top: height * 0.15,
    left: -30,
  },
  element2: {
    width: 60,
    height: 60,
    top: height * 0.3,
    right: -20,
  },
  element3: {
    width: 80,
    height: 80,
    bottom: height * 0.25,
    left: width * 0.1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.md,
    paddingTop: spacing.lg,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    ...typography.styles.h3,
    color: colors.background,
  },
  shareButton: {
    padding: spacing.sm,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.screenPadding,
  },
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.full,
    marginBottom: spacing.xl,
  },
  categoryText: {
    ...typography.styles.bodySmall,
    color: colors.background,
    fontWeight: typography.fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  affirmationContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  quoteIcon: {
    marginBottom: spacing.lg,
    opacity: 0.7,
  },
  affirmationText: {
    ...typography.styles.affirmation,
    color: colors.background,
    textAlign: 'center',
    marginBottom: spacing.lg,
    lineHeight: typography.styles.affirmation.fontSize * 1.6,
  },
  affirmationAuthor: {
    ...typography.styles.body,
    color: colors.background,
    opacity: 0.8,
    fontStyle: 'italic',
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: spacing['3xl'],
    gap: spacing.lg,
  },
  actionButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  likedButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  navigation: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
    alignItems: 'center',
  },
  progressContainer: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    gap: spacing.sm,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  activeProgressDot: {
    backgroundColor: colors.background,
    width: 24,
  },
  navigationButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: spacing.lg,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  reminderButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: spacing.borderRadius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  reminderContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  reminderText: {
    ...typography.styles.body,
    color: colors.background,
    fontWeight: typography.fontWeight.medium,
  },
});

export default AffirmationScreen;