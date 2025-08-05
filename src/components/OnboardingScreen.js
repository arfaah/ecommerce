import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  ScrollView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      icon: 'heart',
      title: 'Welcome to Your Journey',
      subtitle: 'Take the first step towards better mental health and wellbeing',
      color: colors.mood.excellent,
    },
    {
      icon: 'chatbubble-ellipses',
      title: 'AI-Powered Support',
      subtitle: 'Get personalized guidance and support whenever you need it',
      color: colors.secondary,
    },
    {
      icon: 'analytics',
      title: 'Track Your Progress',
      subtitle: 'Monitor your mood and celebrate your mental wellness journey',
      color: colors.primary,
    },
    {
      icon: 'shield-checkmark',
      title: 'Safe & Confidential',
      subtitle: 'Your privacy and security are our top priorities',
      color: colors.accent,
    }
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.navigate('Main');
    }
  };

  const skipOnboarding = () => {
    navigation.navigate('Main');
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={colors.gradients.primary}
        style={styles.gradient}
      >
        {/* Skip Button */}
        <View style={styles.header}>
          <TouchableOpacity onPress={skipOnboarding} style={styles.skipButton}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <ScrollView 
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <Animatable.View
            key={currentSlide}
            animation="fadeInUp"
            duration={800}
            style={styles.slideContainer}
          >
            {/* Illustration */}
            <View style={styles.illustrationContainer}>
              <View style={[styles.illustration, { backgroundColor: slides[currentSlide].color }]}>
                <Ionicons 
                  name={slides[currentSlide].icon} 
                  size={80} 
                  color={colors.background} 
                />
              </View>
              
              {/* Decorative circles */}
              <View style={[styles.decorativeCircle, styles.circle1]} />
              <View style={[styles.decorativeCircle, styles.circle2]} />
              <View style={[styles.decorativeCircle, styles.circle3]} />
            </View>

            {/* Text Content */}
            <View style={styles.textContainer}>
              <Text style={styles.title}>
                {slides[currentSlide].title}
              </Text>
              <Text style={styles.subtitle}>
                {slides[currentSlide].subtitle}
              </Text>
            </View>
          </Animatable.View>
        </ScrollView>

        {/* Navigation */}
        <View style={styles.navigation}>
          {/* Dots Indicator */}
          <View style={styles.dotsContainer}>
            {slides.map((_, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => goToSlide(index)}
                style={[
                  styles.dot,
                  currentSlide === index && styles.activeDot
                ]}
              />
            ))}
          </View>

          {/* Next Button */}
          <TouchableOpacity style={styles.nextButton} onPress={nextSlide}>
            <LinearGradient
              colors={[colors.primary, colors.primaryDark]}
              style={styles.nextButtonGradient}
            >
              {currentSlide === slides.length - 1 ? (
                <Text style={styles.nextButtonText}>Get Started</Text>
              ) : (
                <>
                  <Text style={styles.nextButtonText}>Next</Text>
                  <Ionicons name="arrow-forward" size={20} color={colors.background} />
                </>
              )}
            </LinearGradient>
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
  header: {
    alignItems: 'flex-end',
    paddingHorizontal: spacing.screenPadding,
    paddingTop: spacing.md,
  },
  skipButton: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  skipText: {
    ...typography.styles.body,
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.screenPadding,
  },
  slideContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 400,
  },
  illustrationContainer: {
    position: 'relative',
    marginBottom: spacing['4xl'],
    alignItems: 'center',
    justifyContent: 'center',
  },
  illustration: {
    width: 160,
    height: 160,
    borderRadius: 80,
    justifyContent: 'center',
    alignItems: 'center',
    ...spacing.shadow.large,
  },
  decorativeCircle: {
    position: 'absolute',
    borderRadius: spacing.borderRadius.full,
    opacity: 0.1,
  },
  circle1: {
    width: 100,
    height: 100,
    backgroundColor: colors.secondary,
    top: -20,
    left: -30,
  },
  circle2: {
    width: 60,
    height: 60,
    backgroundColor: colors.accent,
    bottom: -10,
    right: -20,
  },
  circle3: {
    width: 40,
    height: 40,
    backgroundColor: colors.primary,
    top: 20,
    right: -40,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  title: {
    ...typography.styles.h2,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  subtitle: {
    ...typography.styles.body,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
  },
  navigation: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
    marginHorizontal: spacing.xs,
  },
  activeDot: {
    width: 24,
    backgroundColor: colors.primary,
  },
  nextButton: {
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadow.medium,
  },
  nextButtonGradient: {
    height: 56,
    borderRadius: spacing.borderRadius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    ...typography.styles.button,
    color: colors.background,
    marginRight: spacing.sm,
  },
});

export default OnboardingScreen;