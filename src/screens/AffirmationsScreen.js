import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const { width, height } = Dimensions.get('window');

const AffirmationsScreen = ({ navigation }) => {
  const [currentAffirmationIndex, setCurrentAffirmationIndex] = useState(0);
  const [favoriteAffirmations, setFavoriteAffirmations] = useState(new Set());
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const floatingAnim1 = useRef(new Animated.Value(0)).current;
  const floatingAnim2 = useRef(new Animated.Value(0)).current;
  const floatingAnim3 = useRef(new Animated.Value(0)).current;

  const affirmations = [
    {
      id: 1,
      text: "I am worthy of love and respect, exactly as I am.",
      category: "Self-Love",
      color: colors.softPink,
    },
    {
      id: 2,
      text: "I choose peace over worry, and trust in my ability to handle whatever comes my way.",
      category: "Peace",
      color: colors.calm,
    },
    {
      id: 3,
      text: "My mental health matters, and I am taking positive steps to nurture it.",
      category: "Wellness",
      color: colors.mintGreen,
    },
    {
      id: 4,
      text: "I am resilient, and I have overcome challenges before. I can do it again.",
      category: "Strength",
      color: colors.pastelBlue,
    },
    {
      id: 5,
      text: "Today I choose to focus on what I can control and let go of what I cannot.",
      category: "Control",
      color: colors.lavender,
    },
    {
      id: 6,
      text: "I am grateful for this moment and the opportunity to grow and heal.",
      category: "Gratitude",
      color: colors.peach,
    },
    {
      id: 7,
      text: "My feelings are valid, and it's okay to take time to process them.",
      category: "Validation",
      color: colors.happy,
    },
    {
      id: 8,
      text: "I am creating a life filled with joy, purpose, and meaningful connections.",
      category: "Purpose",
      color: colors.excited,
    },
  ];

  const currentAffirmation = affirmations[currentAffirmationIndex];

  useEffect(() => {
    // Start floating animations
    const createFloatingAnimation = (animValue, duration, delay = 0) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animValue, {
            toValue: 1,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
        ])
      );
    };

    createFloatingAnimation(floatingAnim1, 3000).start();
    createFloatingAnimation(floatingAnim2, 4000, 1000).start();
    createFloatingAnimation(floatingAnim3, 3500, 2000).start();
  }, []);

  const nextAffirmation = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentAffirmationIndex((prev) => 
        prev === affirmations.length - 1 ? 0 : prev + 1
      );
      
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const previousAffirmation = () => {
    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setCurrentAffirmationIndex((prev) => 
        prev === 0 ? affirmations.length - 1 : prev - 1
      );
      
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };

  const toggleFavorite = (affirmationId) => {
    const newFavorites = new Set(favoriteAffirmations);
    if (newFavorites.has(affirmationId)) {
      newFavorites.delete(affirmationId);
    } else {
      newFavorites.add(affirmationId);
    }
    setFavoriteAffirmations(newFavorites);
  };

  const getRandomAffirmation = () => {
    const randomIndex = Math.floor(Math.random() * affirmations.length);
    setCurrentAffirmationIndex(randomIndex);
    
    // Animate the change
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.softWhite, colors.lavenderLight, colors.pastelBlueLight]}
        style={styles.gradient}
      >
        {/* Floating Elements */}
        <Animated.View
          style={[
            styles.floatingElement1,
            {
              transform: [
                {
                  translateY: floatingAnim1.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -20],
                  }),
                },
                {
                  rotate: floatingAnim1.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', '5deg'],
                  }),
                },
              ],
            },
          ]}
        />
        
        <Animated.View
          style={[
            styles.floatingElement2,
            {
              transform: [
                {
                  translateY: floatingAnim2.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 15],
                  }),
                },
                {
                  scale: floatingAnim2.interpolate({
                    inputRange: [0, 1],
                    outputRange: [1, 1.1],
                  }),
                },
              ],
            },
          ]}
        />
        
        <Animated.View
          style={[
            styles.floatingElement3,
            {
              transform: [
                {
                  translateX: floatingAnim3.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 10],
                  }),
                },
                {
                  translateY: floatingAnim3.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -10],
                  }),
                },
              ],
            },
          ]}
        />

        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.darkGray} />
          </TouchableOpacity>
          
          <Text style={[textStyles.heading, styles.headerTitle]}>
            Daily Affirmations
          </Text>
          
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() => toggleFavorite(currentAffirmation.id)}
          >
            <Ionicons 
              name={favoriteAffirmations.has(currentAffirmation.id) ? "heart" : "heart-outline"} 
              size={24} 
              color={favoriteAffirmations.has(currentAffirmation.id) ? colors.emergency : colors.mediumGray} 
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Main Affirmation Card */}
          <Animated.View
            style={[
              styles.affirmationContainer,
              {
                opacity: fadeAnim,
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={[colors.softWhite, currentAffirmation.color + '20']}
              style={styles.affirmationCard}
            >
              <View style={styles.categoryContainer}>
                <View style={[styles.categoryDot, { backgroundColor: currentAffirmation.color }]} />
                <Text style={[textStyles.caption, styles.categoryText]}>
                  {currentAffirmation.category}
                </Text>
              </View>
              
              <Text style={[textStyles.title, styles.affirmationText]}>
                "{currentAffirmation.text}"
              </Text>
              
              <View style={styles.affirmationFooter}>
                <Text style={[textStyles.caption, styles.affirmationIndex]}>
                  {currentAffirmationIndex + 1} of {affirmations.length}
                </Text>
              </View>
            </LinearGradient>
          </Animated.View>

          {/* Navigation Controls */}
          <View style={styles.navigationContainer}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={previousAffirmation}
            >
              <Ionicons name="chevron-back" size={24} color={colors.pastelBlueDark} />
            </TouchableOpacity>
            
            <View style={styles.dotsContainer}>
              {affirmations.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.dot,
                    index === currentAffirmationIndex && styles.activeDot,
                  ]}
                />
              ))}
            </View>
            
            <TouchableOpacity
              style={styles.navButton}
              onPress={nextAffirmation}
            >
              <Ionicons name="chevron-forward" size={24} color={colors.pastelBlueDark} />
            </TouchableOpacity>
          </View>

          {/* Action Buttons */}
          <View style={styles.actionsContainer}>
            <Button
              title="Random Affirmation"
              variant="outline"
              onPress={getRandomAffirmation}
              style={styles.actionButton}
            />
            
            <Button
              title="Share"
              variant="secondary"
              onPress={() => {
                // Share functionality would go here
                console.log('Sharing:', currentAffirmation.text);
              }}
              style={styles.actionButton}
            />
          </View>

          {/* Daily Practice Card */}
          <Card style={styles.practiceCard} variant="lavender">
            <View style={styles.practiceHeader}>
              <Ionicons name="time" size={20} color={colors.pastelBlueDark} />
              <Text style={[textStyles.subheading, styles.practiceTitle]}>
                Daily Practice
              </Text>
            </View>
            
            <Text style={[textStyles.body, styles.practiceDescription]}>
              Take a moment to breathe deeply and repeat this affirmation to yourself. 
              Feel the words resonate within you.
            </Text>
            
            <View style={styles.practiceSteps}>
              <View style={styles.practiceStep}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>1</Text>
                </View>
                <Text style={[textStyles.bodySmall, styles.stepText]}>
                  Read the affirmation slowly
                </Text>
              </View>
              
              <View style={styles.practiceStep}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>2</Text>
                </View>
                <Text style={[textStyles.bodySmall, styles.stepText]}>
                  Take three deep breaths
                </Text>
              </View>
              
              <View style={styles.practiceStep}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>3</Text>
                </View>
                <Text style={[textStyles.bodySmall, styles.stepText]}>
                  Repeat with intention
                </Text>
              </View>
            </View>
          </Card>

          {/* Mindfulness Reminder */}
          <Card style={styles.reminderCard}>
            <View style={styles.reminderContent}>
              <Ionicons name="leaf" size={24} color={colors.mintGreen} />
              <View style={styles.reminderText}>
                <Text style={[textStyles.bodySmall, styles.reminderTitle]}>
                  Mindful Moment
                </Text>
                <Text style={[textStyles.caption, styles.reminderSubtitle]}>
                  Remember: You are exactly where you need to be in this moment.
                </Text>
              </View>
            </View>
          </Card>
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
  
  // Floating elements for animation
  floatingElement1: {
    position: 'absolute',
    top: 100,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.lavender + '30',
    zIndex: 0,
  },
  
  floatingElement2: {
    position: 'absolute',
    top: 250,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.pastelBlue + '40',
    zIndex: 0,
  },
  
  floatingElement3: {
    position: 'absolute',
    bottom: 200,
    right: 50,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.mintGreen + '50',
    zIndex: 0,
  },
  
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
    backgroundColor: colors.softWhite + 'E0',
    borderBottomWidth: 1,
    borderBottomColor: colors.softGray,
    zIndex: 1,
  },
  
  backButton: {
    padding: spacing.xs,
  },
  
  headerTitle: {
    color: colors.darkGray,
    flex: 1,
    textAlign: 'center',
  },
  
  favoriteButton: {
    padding: spacing.xs,
  },
  
  scrollContent: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.lg,
    zIndex: 1,
  },
  
  affirmationContainer: {
    marginBottom: spacing.xl,
  },
  
  affirmationCard: {
    borderRadius: spacing.borderRadius.xl,
    padding: spacing.xl,
    minHeight: 280,
    justifyContent: 'space-between',
    ...spacing.shadows.large,
  },
  
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  
  categoryDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  
  categoryText: {
    color: colors.mediumGray,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  
  affirmationText: {
    color: colors.darkGray,
    textAlign: 'center',
    lineHeight: 36,
    fontStyle: 'italic',
    flex: 1,
    textAlignVertical: 'center',
  },
  
  affirmationFooter: {
    alignItems: 'center',
  },
  
  affirmationIndex: {
    color: colors.mediumGray,
  },
  
  navigationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  
  navButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.softWhite,
    alignItems: 'center',
    justifyContent: 'center',
    ...spacing.shadows.small,
  },
  
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.softGray,
    marginHorizontal: 3,
  },
  
  activeDot: {
    backgroundColor: colors.pastelBlueDark,
    width: 20,
  },
  
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  
  actionButton: {
    flex: 1,
    marginHorizontal: spacing.xs,
  },
  
  practiceCard: {
    marginBottom: spacing.lg,
  },
  
  practiceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  practiceTitle: {
    color: colors.darkGray,
    marginLeft: spacing.sm,
  },
  
  practiceDescription: {
    color: colors.mediumGray,
    marginBottom: spacing.lg,
    lineHeight: 22,
  },
  
  practiceSteps: {
    gap: spacing.md,
  },
  
  practiceStep: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.pastelBlueDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  
  stepNumberText: {
    color: colors.softWhite,
    fontSize: 12,
    fontWeight: '600',
  },
  
  stepText: {
    color: colors.darkGray,
    flex: 1,
  },
  
  reminderCard: {
    marginBottom: spacing.md,
  },
  
  reminderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  reminderText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  
  reminderTitle: {
    color: colors.darkGray,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  
  reminderSubtitle: {
    color: colors.mediumGray,
    lineHeight: 16,
  },
});

export default AffirmationsScreen;