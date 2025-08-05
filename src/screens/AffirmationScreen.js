import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Animated,
  Dimensions 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width, height } = Dimensions.get('window');

const AffirmationScreen = ({ navigation }) => {
  const [currentAffirmation, setCurrentAffirmation] = useState(0);
  const [fadeAnim] = useState(new Animated.Value(1));
  const [scaleAnim] = useState(new Animated.Value(1));
  const [floatingAnim] = useState(new Animated.Value(0));

  const affirmations = [
    {
      text: "You are enough, exactly as you are right now.",
      author: "Self-Compassion",
      category: "Self-Love"
    },
    {
      text: "Every small step you take matters and brings you closer to your goals.",
      author: "Progress",
      category: "Growth"
    },
    {
      text: "Your feelings are valid, and it's okay to take time to process them.",
      author: "Emotional Wellness",
      category: "Acceptance"
    },
    {
      text: "You have survived difficult times before, and you have the strength to do it again.",
      author: "Resilience",
      category: "Strength"
    },
    {
      text: "Today is a new opportunity to be kind to yourself and others.",
      author: "Mindfulness",
      category: "Kindness"
    },
    {
      text: "You deserve love, happiness, and all the good things life has to offer.",
      author: "Self-Worth",
      category: "Deserving"
    }
  ];

  useEffect(() => {
    // Floating animation
    const floatingAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(floatingAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(floatingAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    );
    floatingAnimation.start();

    return () => floatingAnimation.stop();
  }, []);

  const nextAffirmation = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setCurrentAffirmation((prev) => (prev + 1) % affirmations.length);
    }, 300);
  };

  const previousAffirmation = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();

    setTimeout(() => {
      setCurrentAffirmation((prev) => 
        prev === 0 ? affirmations.length - 1 : prev - 1
      );
    }, 300);
  };

  const handleLikeAffirmation = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.2,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const currentAff = affirmations[currentAffirmation];

  const floatingTranslateY = floatingAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <GradientBackground colors={colors.primaryGradient}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.charcoal} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Daily Affirmation</Text>
          <TouchableOpacity>
            <Icon name="bookmark" size={24} color={colors.charcoal} />
          </TouchableOpacity>
        </View>

        {/* Floating Elements */}
        <Animated.View 
          style={[
            styles.floatingElement, 
            styles.floatingElement1,
            { transform: [{ translateY: floatingTranslateY }] }
          ]}
        >
          <Icon name="heart" size={20} color={colors.coral} />
        </Animated.View>

        <Animated.View 
          style={[
            styles.floatingElement, 
            styles.floatingElement2,
            { transform: [{ translateY: floatingTranslateY }] }
          ]}
        >
          <Icon name="star" size={16} color={colors.warmGold} />
        </Animated.View>

        <Animated.View 
          style={[
            styles.floatingElement, 
            styles.floatingElement3,
            { transform: [{ translateY: floatingTranslateY }] }
          ]}
        >
          <Icon name="sun" size={18} color={colors.successGreen} />
        </Animated.View>

        {/* Main Content */}
        <View style={styles.contentContainer}>
          <Animated.View 
            style={[
              styles.affirmationCard,
              { 
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            <Card style={styles.card}>
              <View style={styles.categoryContainer}>
                <Text style={styles.category}>{currentAff.category}</Text>
              </View>

              <Text style={styles.affirmationText}>
                "{currentAff.text}"
              </Text>

              <Text style={styles.author}>— {currentAff.author}</Text>

              <View style={styles.progressContainer}>
                <View style={styles.progressDots}>
                  {affirmations.map((_, index) => (
                    <View
                      key={index}
                      style={[
                        styles.progressDot,
                        index === currentAffirmation && styles.activeDot
                      ]}
                    />
                  ))}
                </View>
              </View>
            </Card>
          </Animated.View>

          {/* Navigation Controls */}
          <View style={styles.navigationContainer}>
            <TouchableOpacity 
              style={styles.navButton}
              onPress={previousAffirmation}
            >
              <Icon name="chevron-left" size={24} color={colors.pastelBlueDark} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.likeButton}
              onPress={handleLikeAffirmation}
            >
              <Icon name="heart" size={24} color={colors.coral} />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.navButton}
              onPress={nextAffirmation}
            >
              <Icon name="chevron-right" size={24} color={colors.pastelBlueDark} />
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtonsContainer}>
            <Button
              title="Share This Affirmation"
              onPress={() => {}}
              variant="secondary"
              style={styles.shareButton}
            />
            
            <Button
              title="Set Daily Reminder"
              onPress={() => {}}
              variant="primary"
              style={styles.reminderButton}
            />
          </View>
        </View>

        {/* Bottom Tips */}
        <View style={styles.tipsContainer}>
          <View style={styles.tipItem}>
            <Icon name="sunrise" size={16} color={colors.warmGold} />
            <Text style={styles.tipText}>Read your affirmation each morning</Text>
          </View>
          <View style={styles.tipItem}>
            <Icon name="repeat" size={16} color={colors.pastelBlueDark} />
            <Text style={styles.tipText}>Repeat it throughout the day</Text>
          </View>
          <View style={styles.tipItem}>
            <Icon name="smile" size={16} color={colors.successGreen} />
            <Text style={styles.tipText}>Believe in the words you speak</Text>
          </View>
        </View>
      </View>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenPadding,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.lg,
  },
  headerTitle: {
    fontSize: typography.sizes.h3,
    fontWeight: typography.weights.bold,
    color: colors.charcoal,
  },
  floatingElement: {
    position: 'absolute',
    backgroundColor: colors.softWhite,
    borderRadius: spacing.borderRadius.round,
    padding: spacing.sm,
    ...spacing.shadows.light,
  },
  floatingElement1: {
    top: height * 0.2,
    right: spacing.xl,
  },
  floatingElement2: {
    top: height * 0.35,
    left: spacing.lg,
  },
  floatingElement3: {
    top: height * 0.5,
    right: spacing.lg,
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  affirmationCard: {
    width: '100%',
    marginBottom: spacing.xl,
  },
  card: {
    backgroundColor: colors.softWhite,
    ...spacing.shadows.medium,
    paddingVertical: spacing.xl,
  },
  categoryContainer: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  category: {
    fontSize: typography.sizes.bodySmall,
    color: colors.pastelBlueDark,
    fontWeight: typography.weights.semiBold,
    backgroundColor: colors.lavenderLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: spacing.borderRadius.xl,
    overflow: 'hidden',
  },
  affirmationText: {
    fontSize: typography.sizes.h4,
    color: colors.charcoal,
    textAlign: 'center',
    lineHeight: typography.lineHeights.relaxed * typography.sizes.h4,
    fontWeight: typography.weights.medium,
    marginBottom: spacing.lg,
    fontStyle: 'italic',
  },
  author: {
    fontSize: typography.sizes.body,
    color: colors.softGray,
    textAlign: 'center',
    fontWeight: typography.weights.medium,
    marginBottom: spacing.lg,
  },
  progressContainer: {
    alignItems: 'center',
  },
  progressDots: {
    flexDirection: 'row',
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.lightGray,
    marginHorizontal: spacing.xs,
  },
  activeDot: {
    backgroundColor: colors.pastelBlueDark,
    width: 24,
    borderRadius: 4,
  },
  navigationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  navButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.softWhite,
    alignItems: 'center',
    justifyContent: 'center',
    ...spacing.shadows.light,
    marginHorizontal: spacing.lg,
  },
  likeButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.softWhite,
    alignItems: 'center',
    justifyContent: 'center',
    ...spacing.shadows.medium,
  },
  actionButtonsContainer: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  shareButton: {
    marginBottom: spacing.md,
  },
  reminderButton: {
    marginBottom: spacing.lg,
  },
  tipsContainer: {
    paddingBottom: spacing.xl,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  tipText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
    marginLeft: spacing.sm,
    fontWeight: typography.weights.medium,
  },
});

export default AffirmationScreen;