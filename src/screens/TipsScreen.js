import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/common/Card';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const TipsScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedTip, setExpandedTip] = useState(null);

  const categories = [
    { id: 'all', name: 'All Tips', icon: 'grid', color: colors.pastelBlue },
    { id: 'breathing', name: 'Breathing', icon: 'fitness', color: colors.calm },
    { id: 'mindfulness', name: 'Mindfulness', icon: 'leaf', color: colors.mintGreen },
    { id: 'anxiety', name: 'Anxiety', icon: 'heart', color: colors.lavender },
    { id: 'sleep', name: 'Sleep', icon: 'moon', color: colors.pastelBlueDark },
    { id: 'stress', name: 'Stress', icon: 'shield', color: colors.peach },
  ];

  const tips = [
    {
      id: 1,
      title: '4-7-8 Breathing Technique',
      category: 'breathing',
      duration: '2-3 minutes',
      difficulty: 'Beginner',
      icon: 'fitness',
      color: colors.calm,
      description: 'A simple breathing exercise to reduce anxiety and promote relaxation.',
      steps: [
        'Sit comfortably with your back straight',
        'Exhale completely through your mouth',
        'Inhale through your nose for 4 counts',
        'Hold your breath for 7 counts',
        'Exhale through your mouth for 8 counts',
        'Repeat 3-4 times'
      ],
      benefits: ['Reduces anxiety', 'Improves sleep', 'Lowers stress levels']
    },
    {
      id: 2,
      title: '5-4-3-2-1 Grounding Exercise',
      category: 'anxiety',
      duration: '3-5 minutes',
      difficulty: 'Beginner',
      icon: 'eye',
      color: colors.lavender,
      description: 'Use your senses to ground yourself in the present moment.',
      steps: [
        'Name 5 things you can see',
        'Name 4 things you can touch',
        'Name 3 things you can hear',
        'Name 2 things you can smell',
        'Name 1 thing you can taste'
      ],
      benefits: ['Reduces anxiety', 'Grounds you in the present', 'Stops panic attacks']
    },
    {
      id: 3,
      title: 'Progressive Muscle Relaxation',
      category: 'stress',
      duration: '10-15 minutes',
      difficulty: 'Intermediate',
      icon: 'body',
      color: colors.peach,
      description: 'Systematically tense and relax different muscle groups.',
      steps: [
        'Lie down in a comfortable position',
        'Start with your toes - tense for 5 seconds, then relax',
        'Work your way up through each muscle group',
        'Focus on the contrast between tension and relaxation',
        'End with your face and scalp muscles'
      ],
      benefits: ['Reduces muscle tension', 'Improves sleep quality', 'Lowers stress hormones']
    },
    {
      id: 4,
      title: 'Mindful Walking',
      category: 'mindfulness',
      duration: '5-20 minutes',
      difficulty: 'Beginner',
      icon: 'walk',
      color: colors.mintGreen,
      description: 'Turn a simple walk into a mindfulness practice.',
      steps: [
        'Choose a quiet path or even walk indoors',
        'Start walking at a slower pace than usual',
        'Focus on the sensation of your feet touching the ground',
        'Notice your breathing naturally',
        'When your mind wanders, gently return focus to walking'
      ],
      benefits: ['Improves focus', 'Reduces rumination', 'Boosts mood']
    },
    {
      id: 5,
      title: 'Sleep Hygiene Routine',
      category: 'sleep',
      duration: '30-60 minutes',
      difficulty: 'Beginner',
      icon: 'moon',
      color: colors.pastelBlueDark,
      description: 'Create a calming bedtime routine for better sleep.',
      steps: [
        'Set a consistent bedtime and wake time',
        'Dim lights 1 hour before bed',
        'Avoid screens 30 minutes before sleep',
        'Try gentle stretching or reading',
        'Keep your bedroom cool and dark'
      ],
      benefits: ['Improves sleep quality', 'Reduces insomnia', 'Better mood regulation']
    },
    {
      id: 6,
      title: 'Journaling for Mental Health',
      category: 'mindfulness',
      duration: '10-15 minutes',
      difficulty: 'Beginner',
      icon: 'journal',
      color: colors.softPink,
      description: 'Use writing to process emotions and thoughts.',
      steps: [
        'Set aside time each day for writing',
        'Write about your feelings without judgment',
        'Try gratitude journaling - list 3 good things',
        'Explore challenging situations and emotions',
        'Read back occasionally to notice patterns'
      ],
      benefits: ['Processes emotions', 'Reduces anxiety', 'Improves self-awareness']
    }
  ];

  const filteredTips = selectedCategory === 'all' 
    ? tips 
    : tips.filter(tip => tip.category === selectedCategory);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return colors.mintGreen;
      case 'Intermediate': return colors.happy;
      case 'Advanced': return colors.emergency;
      default: return colors.mediumGray;
    }
  };

  const renderCategory = ({ item }) => {
    const isSelected = selectedCategory === item.id;
    
    return (
      <TouchableOpacity
        style={[
          styles.categoryButton,
          isSelected && styles.categoryButtonSelected,
          { borderColor: item.color }
        ]}
        onPress={() => setSelectedCategory(item.id)}
      >
        <View style={[styles.categoryIcon, { backgroundColor: isSelected ? item.color : colors.softGray }]}>
          <Ionicons 
            name={item.icon} 
            size={16} 
            color={isSelected ? colors.softWhite : colors.mediumGray} 
          />
        </View>
        <Text style={[
          textStyles.caption,
          styles.categoryText,
          isSelected && styles.categoryTextSelected
        ]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderTip = ({ item }) => {
    const isExpanded = expandedTip === item.id;
    
    return (
      <Card 
        style={styles.tipCard}
        onPress={() => setExpandedTip(isExpanded ? null : item.id)}
      >
        <View style={styles.tipHeader}>
          <View style={[styles.tipIcon, { backgroundColor: item.color }]}>
            <Ionicons name={item.icon} size={20} color={colors.softWhite} />
          </View>
          
          <View style={styles.tipInfo}>
            <Text style={[textStyles.subheading, styles.tipTitle]}>
              {item.title}
            </Text>
            <View style={styles.tipMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="time" size={12} color={colors.mediumGray} />
                <Text style={[textStyles.caption, styles.metaText]}>
                  {item.duration}
                </Text>
              </View>
              <View style={[styles.difficultyBadge, { backgroundColor: getDifficultyColor(item.difficulty) }]}>
                <Text style={[textStyles.caption, styles.difficultyText]}>
                  {item.difficulty}
                </Text>
              </View>
            </View>
          </View>
          
          <Ionicons 
            name={isExpanded ? "chevron-up" : "chevron-down"} 
            size={20} 
            color={colors.mediumGray} 
          />
        </View>
        
        <Text style={[textStyles.body, styles.tipDescription]}>
          {item.description}
        </Text>
        
        {isExpanded && (
          <View style={styles.expandedContent}>
            <View style={styles.stepsSection}>
              <Text style={[textStyles.bodySmall, styles.sectionTitle]}>
                How to do it:
              </Text>
              {item.steps.map((step, index) => (
                <View key={index} style={styles.stepItem}>
                  <View style={styles.stepNumber}>
                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={[textStyles.bodySmall, styles.stepText]}>
                    {step}
                  </Text>
                </View>
              ))}
            </View>
            
            <View style={styles.benefitsSection}>
              <Text style={[textStyles.bodySmall, styles.sectionTitle]}>
                Benefits:
              </Text>
              <View style={styles.benefitsList}>
                {item.benefits.map((benefit, index) => (
                  <View key={index} style={styles.benefitItem}>
                    <Ionicons name="checkmark-circle" size={16} color={colors.success} />
                    <Text style={[textStyles.bodySmall, styles.benefitText]}>
                      {benefit}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.softWhite, colors.lavenderLight]}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.darkGray} />
          </TouchableOpacity>
          
          <Text style={[textStyles.heading, styles.headerTitle]}>
            Wellness Tips
          </Text>
          
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={20} color={colors.mediumGray} />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* Tips List */}
        <FlatList
          data={filteredTips}
          renderItem={renderTip}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.tipsList}
          showsVerticalScrollIndicator={false}
        />

        {/* Quick Access Card */}
        <Card style={styles.quickAccessCard} variant="blue">
          <View style={styles.quickAccessContent}>
            <Ionicons name="flash" size={24} color={colors.pastelBlueDark} />
            <View style={styles.quickAccessText}>
              <Text style={[textStyles.bodySmall, styles.quickAccessTitle]}>
                Need immediate help?
              </Text>
              <Text style={[textStyles.caption, styles.quickAccessSubtitle]}>
                Try the 4-7-8 breathing exercise for quick relief
              </Text>
            </View>
            <TouchableOpacity
              style={styles.quickAccessButton}
              onPress={() => setExpandedTip(1)}
            >
              <Text style={[textStyles.caption, styles.quickAccessButtonText]}>
                Try Now
              </Text>
            </TouchableOpacity>
          </View>
        </Card>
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
    backgroundColor: colors.softWhite,
    borderBottomWidth: 1,
    borderBottomColor: colors.softGray,
  },
  
  backButton: {
    padding: spacing.xs,
  },
  
  headerTitle: {
    color: colors.darkGray,
    flex: 1,
    textAlign: 'center',
  },
  
  searchButton: {
    padding: spacing.xs,
  },
  
  categoriesSection: {
    paddingVertical: spacing.md,
    backgroundColor: colors.offWhite,
  },
  
  categoriesList: {
    paddingHorizontal: spacing.screenHorizontal,
  },
  
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
    borderRadius: spacing.borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.softGray,
    backgroundColor: colors.softWhite,
  },
  
  categoryButtonSelected: {
    backgroundColor: colors.lavenderLight,
    ...spacing.shadows.small,
  },
  
  categoryIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.xs,
  },
  
  categoryText: {
    color: colors.mediumGray,
  },
  
  categoryTextSelected: {
    color: colors.darkGray,
    fontWeight: '500',
  },
  
  tipsList: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
  },
  
  tipCard: {
    marginBottom: spacing.md,
  },
  
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  
  tipInfo: {
    flex: 1,
  },
  
  tipTitle: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  tipMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  
  metaText: {
    color: colors.mediumGray,
    marginLeft: spacing.xs,
  },
  
  difficultyBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: spacing.borderRadius.sm,
  },
  
  difficultyText: {
    color: colors.softWhite,
    fontWeight: '500',
    fontSize: 10,
  },
  
  tipDescription: {
    color: colors.mediumGray,
    marginBottom: spacing.sm,
    lineHeight: 20,
  },
  
  expandedContent: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.softGray,
  },
  
  stepsSection: {
    marginBottom: spacing.lg,
  },
  
  sectionTitle: {
    color: colors.darkGray,
    fontWeight: '600',
    marginBottom: spacing.sm,
  },
  
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  
  stepNumber: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.pastelBlueDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  
  stepNumberText: {
    color: colors.softWhite,
    fontSize: 10,
    fontWeight: '600',
  },
  
  stepText: {
    color: colors.darkGray,
    flex: 1,
    lineHeight: 18,
  },
  
  benefitsSection: {
    marginBottom: spacing.sm,
  },
  
  benefitsList: {
    gap: spacing.xs,
  },
  
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  benefitText: {
    color: colors.darkGray,
    marginLeft: spacing.sm,
  },
  
  quickAccessCard: {
    margin: spacing.screenHorizontal,
    marginTop: 0,
  },
  
  quickAccessContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  quickAccessText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  
  quickAccessTitle: {
    color: colors.darkGray,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  
  quickAccessSubtitle: {
    color: colors.mediumGray,
  },
  
  quickAccessButton: {
    backgroundColor: colors.pastelBlueDark,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.md,
  },
  
  quickAccessButtonText: {
    color: colors.softWhite,
    fontWeight: '500',
  },
});

export default TipsScreen;