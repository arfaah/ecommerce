import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import GradientBackground from '../components/GradientBackground';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const handleGetStarted = () => {
    navigation.replace('Main');
  };

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* Illustration Area */}
        <View style={styles.illustrationContainer}>
          <View style={styles.iconCircle}>
            <Icon name="heart" size={60} color={colors.pastelBlueDark} />
          </View>
          <View style={[styles.iconCircle, styles.iconCircleSmall, { top: 20, right: 40 }]}>
            <Icon name="sun" size={30} color={colors.warmGold} />
          </View>
          <View style={[styles.iconCircle, styles.iconCircleSmall, { bottom: 40, left: 30 }]}>
            <Icon name="smile" size={25} color={colors.successGreen} />
          </View>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Welcome to Serenity</Text>
          <Text style={styles.subtitle}>Your AI Mental Health Companion</Text>
          
          <Text style={styles.description}>
            Take a moment for yourself. I'm here to support your mental wellness journey with personalized guidance, mood tracking, and daily affirmations.
          </Text>

          {/* Features */}
          <View style={styles.featuresContainer}>
            <View style={styles.feature}>
              <Icon name="message-circle" size={24} color={colors.pastelBlueDark} />
              <Text style={styles.featureText}>24/7 AI Support</Text>
            </View>
            <View style={styles.feature}>
              <Icon name="trending-up" size={24} color={colors.successGreen} />
              <Text style={styles.featureText}>Mood Tracking</Text>
            </View>
            <View style={styles.feature}>
              <Icon name="bookmark" size={24} color={colors.coral} />
              <Text style={styles.featureText}>Daily Affirmations</Text>
            </View>
          </View>
        </View>

        {/* Get Started Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Begin Your Journey"
            onPress={handleGetStarted}
            variant="primary"
            size="large"
            style={styles.getStartedButton}
          />
          <Text style={styles.privacyText}>
            Your conversations are private and secure
          </Text>
        </View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenPadding,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.xl,
  },
  illustrationContainer: {
    flex: 0.4,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.softWhite,
    alignItems: 'center',
    justifyContent: 'center',
    ...spacing.shadows.medium,
  },
  iconCircleSmall: {
    width: 60,
    height: 60,
    borderRadius: 30,
    position: 'absolute',
  },
  content: {
    flex: 0.5,
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  title: {
    fontSize: typography.sizes.h1,
    fontWeight: typography.weights.bold,
    color: colors.charcoal,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontSize: typography.sizes.h4,
    fontWeight: typography.weights.medium,
    color: colors.pastelBlueDark,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  description: {
    fontSize: typography.sizes.body,
    color: colors.softGray,
    textAlign: 'center',
    lineHeight: typography.lineHeights.relaxed * typography.sizes.body,
    marginBottom: spacing.xl,
    paddingHorizontal: spacing.md,
  },
  featuresContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: spacing.md,
  },
  feature: {
    alignItems: 'center',
    flex: 1,
  },
  featureText: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    textAlign: 'center',
    marginTop: spacing.sm,
    fontWeight: typography.weights.medium,
  },
  buttonContainer: {
    flex: 0.1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  getStartedButton: {
    width: width - (spacing.screenPadding * 2),
    marginBottom: spacing.md,
  },
  privacyText: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    textAlign: 'center',
  },
});

export default OnboardingScreen;