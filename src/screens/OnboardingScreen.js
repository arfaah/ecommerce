import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/common/Button';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const { width } = Dimensions.get('window');

const onboardingData = [
  {
    id: 1,
    icon: 'heart',
    title: 'Welcome to Your Safe Space',
    description: 'A gentle companion for your mental wellness journey. Here, you can express yourself freely and find support whenever you need it.',
    color: colors.pastelBlue,
  },
  {
    id: 2,
    icon: 'chatbubbles',
    title: 'AI-Powered Support',
    description: 'Chat with our compassionate AI assistant anytime. Get personalized guidance, coping strategies, and emotional support.',
    color: colors.lavender,
  },
  {
    id: 3,
    icon: 'analytics',
    title: 'Track Your Mood',
    description: 'Monitor your emotional well-being with our intuitive mood tracker. Discover patterns and celebrate your progress.',
    color: colors.mintGreen,
  },
  {
    id: 4,
    icon: 'sunny',
    title: 'Daily Affirmations',
    description: 'Start each day with positive affirmations and mindfulness exercises designed to nurture your mental health.',
    color: colors.peach,
  },
];

const OnboardingScreen = ({ navigation }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 200,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      scrollViewRef.current?.scrollTo({
        x: nextIndex * width,
        animated: true,
      });
    } else {
      navigation.navigate('MainTabs');
    }
  };

  const handleSkip = () => {
    navigation.navigate('MainTabs');
  };

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    setCurrentIndex(index);
  };

  const renderOnboardingItem = (item, index) => (
    <View key={item.id} style={[styles.slide, { width }]}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
          <Ionicons name={item.icon} size={60} color={colors.softWhite} />
        </View>
        
        <Text style={[textStyles.title, styles.title]}>
          {item.title}
        </Text>
        
        <Text style={[textStyles.body, styles.description]}>
          {item.description}
        </Text>
      </Animated.View>
    </View>
  );

  const renderPagination = () => (
    <View style={styles.pagination}>
      {onboardingData.map((_, index) => (
        <View
          key={index}
          style={[
            styles.paginationDot,
            index === currentIndex && styles.paginationDotActive,
          ]}
        />
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.softWhite, colors.lavenderLight, colors.pastelBlueLight]}
        style={styles.gradient}
      >
        {/* Skip Button */}
        <View style={styles.header}>
          <Button
            title="Skip"
            variant="outline"
            size="small"
            onPress={handleSkip}
            style={styles.skipButton}
          />
        </View>

        {/* Onboarding Content */}
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          style={styles.scrollView}
        >
          {onboardingData.map((item, index) => renderOnboardingItem(item, index))}
        </ScrollView>

        {/* Bottom Section */}
        <View style={styles.bottom}>
          {renderPagination()}
          
          <View style={styles.buttonContainer}>
            <Button
              title={currentIndex === onboardingData.length - 1 ? 'Get Started' : 'Next'}
              onPress={handleNext}
              size="large"
              style={styles.nextButton}
            />
          </View>

          {/* Progress Indicator */}
          <View style={styles.progressContainer}>
            <Text style={[textStyles.caption, styles.progressText]}>
              {currentIndex + 1} of {onboardingData.length}
            </Text>
          </View>
        </View>

        {/* Decorative Elements */}
        <View style={styles.decorativeCircle1} />
        <View style={styles.decorativeCircle2} />
        <View style={styles.decorativeCircle3} />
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
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.screenHorizontal,
    paddingTop: spacing.md,
  },
  
  skipButton: {
    backgroundColor: 'transparent',
    borderColor: colors.mediumGray,
  },
  
  scrollView: {
    flex: 1,
  },
  
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.screenHorizontal,
  },
  
  content: {
    alignItems: 'center',
    maxWidth: 320,
  },
  
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
    ...spacing.shadows.large,
  },
  
  title: {
    color: colors.darkGray,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  
  description: {
    color: colors.mediumGray,
    textAlign: 'center',
    lineHeight: 24,
  },
  
  bottom: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingBottom: spacing.screenVertical,
  },
  
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.softGray,
    marginHorizontal: 4,
  },
  
  paginationDotActive: {
    backgroundColor: colors.pastelBlueDark,
    width: 24,
  },
  
  buttonContainer: {
    marginBottom: spacing.md,
  },
  
  nextButton: {
    width: '100%',
  },
  
  progressContainer: {
    alignItems: 'center',
  },
  
  progressText: {
    color: colors.mediumGray,
  },
  
  // Decorative elements
  decorativeCircle1: {
    position: 'absolute',
    top: 100,
    right: -50,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.lavender,
    opacity: 0.3,
  },
  
  decorativeCircle2: {
    position: 'absolute',
    bottom: 200,
    left: -30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.pastelBlue,
    opacity: 0.4,
  },
  
  decorativeCircle3: {
    position: 'absolute',
    top: 300,
    left: 50,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.mintGreen,
    opacity: 0.5,
  },
});

export default OnboardingScreen;