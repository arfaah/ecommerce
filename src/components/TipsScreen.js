import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  FlatList
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const TipsScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedTip, setExpandedTip] = useState(null);

  const categories = [
    { id: 'all', name: 'All Tips', icon: 'apps' },
    { id: 'breathing', name: 'Breathing', icon: 'leaf' },
    { id: 'mindfulness', name: 'Mindfulness', icon: 'flower' },
    { id: 'exercise', name: 'Exercise', icon: 'fitness' },
    { id: 'sleep', name: 'Sleep', icon: 'moon' },
    { id: 'nutrition', name: 'Nutrition', icon: 'nutrition' }
  ];

  const tips = [
    {
      id: 1,
      title: '4-7-8 Breathing Technique',
      category: 'breathing',
      duration: '2-3 minutes',
      difficulty: 'Easy',
      preview: 'A simple breathing exercise to reduce anxiety and promote relaxation.',
      description: 'Inhale for 4 counts, hold for 7 counts, exhale for 8 counts. This technique activates your parasympathetic nervous system, helping you feel calmer and more centered.',
      steps: [
        'Sit comfortably with your back straight',
        'Place your tongue behind your upper teeth',
        'Exhale completely through your mouth',
        'Inhale through your nose for 4 counts',
        'Hold your breath for 7 counts',
        'Exhale through your mouth for 8 counts',
        'Repeat 3-4 times'
      ],
      icon: 'leaf',
      color: colors.success
    },
    {
      id: 2,
      title: 'Progressive Muscle Relaxation',
      category: 'mindfulness',
      duration: '10-15 minutes',
      difficulty: 'Medium',
      preview: 'Release tension by systematically relaxing different muscle groups.',
      description: 'This technique helps you become aware of physical tension and teaches you how to release it, promoting both physical and mental relaxation.',
      steps: [
        'Find a quiet, comfortable place to lie down',
        'Start with your toes, tense for 5 seconds',
        'Release and notice the relaxation',
        'Move up through each muscle group',
        'Include calves, thighs, abdomen, arms, shoulders',
        'Finish with facial muscles',
        'Rest for a few minutes when complete'
      ],
      icon: 'body',
      color: colors.primary
    },
    {
      id: 3,
      title: 'Mindful Walking',
      category: 'exercise',
      duration: '5-20 minutes',
      difficulty: 'Easy',
      preview: 'Combine gentle exercise with mindfulness for mental clarity.',
      description: 'Walking meditation combines physical activity with mindfulness, helping you stay present while getting light exercise.',
      steps: [
        'Choose a quiet path or space',
        'Walk at a slower pace than usual',
        'Focus on the sensation of your feet touching the ground',
        'Notice your surroundings without judgment',
        'If your mind wanders, gently return focus to walking',
        'End with a moment of gratitude'
      ],
      icon: 'walk',
      color: colors.secondary
    },
    {
      id: 4,
      title: 'Sleep Hygiene Routine',
      category: 'sleep',
      duration: '30-60 minutes before bed',
      difficulty: 'Easy',
      preview: 'Create a calming bedtime routine for better sleep quality.',
      description: 'Good sleep hygiene is essential for mental health. This routine helps signal to your body that it\'s time to wind down.',
      steps: [
        'Set a consistent bedtime and wake time',
        'Dim lights 1 hour before bed',
        'Avoid screens 30 minutes before sleep',
        'Try gentle stretching or reading',
        'Keep your bedroom cool and dark',
        'Practice gratitude or journaling',
        'Use relaxation techniques if needed'
      ],
      icon: 'moon',
      color: colors.accent
    },
    {
      id: 5,
      title: 'Gratitude Practice',
      category: 'mindfulness',
      duration: '5-10 minutes',
      difficulty: 'Easy',
      preview: 'Shift your focus to positive aspects of your life.',
      description: 'Regular gratitude practice has been shown to improve mood, reduce stress, and enhance overall well-being.',
      steps: [
        'Find a quiet moment each day',
        'Think of 3 things you\'re grateful for',
        'Be specific about why you\'re grateful',
        'Feel the positive emotion associated with each item',
        'Consider writing them down',
        'Share gratitude with someone if possible'
      ],
      icon: 'heart',
      color: colors.mood.excellent
    },
    {
      id: 6,
      title: 'Mindful Eating',
      category: 'nutrition',
      duration: 'During meals',
      difficulty: 'Medium',
      preview: 'Practice awareness and appreciation while eating.',
      description: 'Mindful eating helps improve your relationship with food and can reduce stress-related eating.',
      steps: [
        'Eat without distractions (no phone, TV)',
        'Take a moment to appreciate your food',
        'Eat slowly and chew thoroughly',
        'Notice flavors, textures, and aromas',
        'Pay attention to hunger and fullness cues',
        'Practice gratitude for your meal'
      ],
      icon: 'restaurant',
      color: colors.warning
    }
  ];

  const filteredTips = selectedCategory === 'all' 
    ? tips 
    : tips.filter(tip => tip.category === selectedCategory);

  const toggleTipExpansion = (tipId) => {
    setExpandedTip(expandedTip === tipId ? null : tipId);
  };

  const renderTip = ({ item, index }) => {
    const isExpanded = expandedTip === item.id;
    
    return (
      <Animatable.View
        animation="fadeInUp"
        delay={index * 100}
        style={styles.tipCard}
      >
        <TouchableOpacity
          onPress={() => toggleTipExpansion(item.id)}
          style={styles.tipHeader}
        >
          <View style={styles.tipIconContainer}>
            <View style={[styles.tipIcon, { backgroundColor: item.color }]}>
              <Ionicons name={item.icon} size={24} color={colors.background} />
            </View>
          </View>
          
          <View style={styles.tipInfo}>
            <Text style={styles.tipTitle}>{item.title}</Text>
            <Text style={styles.tipPreview}>{item.preview}</Text>
            
            <View style={styles.tipMeta}>
              <View style={styles.metaItem}>
                <Ionicons name="time-outline" size={14} color={colors.textLight} />
                <Text style={styles.metaText}>{item.duration}</Text>
              </View>
              <View style={styles.metaItem}>
                <Ionicons name="trending-up-outline" size={14} color={colors.textLight} />
                <Text style={styles.metaText}>{item.difficulty}</Text>
              </View>
            </View>
          </View>
          
          <Ionicons 
            name={isExpanded ? "chevron-up" : "chevron-down"} 
            size={20} 
            color={colors.textLight} 
          />
        </TouchableOpacity>
        
        {isExpanded && (
          <Animatable.View
            animation="fadeInDown"
            duration={300}
            style={styles.tipContent}
          >
            <Text style={styles.tipDescription}>{item.description}</Text>
            
            <Text style={styles.stepsTitle}>How to practice:</Text>
            {item.steps.map((step, stepIndex) => (
              <View key={stepIndex} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{stepIndex + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
            
            <View style={styles.tipActions}>
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="bookmark-outline" size={18} color={colors.primary} />
                <Text style={styles.actionButtonText}>Save</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.actionButton}>
                <Ionicons name="share-outline" size={18} color={colors.primary} />
                <Text style={styles.actionButtonText}>Share</Text>
              </TouchableOpacity>
            </View>
          </Animatable.View>
        )}
      </Animatable.View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={colors.gradients.primary}
        style={styles.gradient}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>Wellness Tips</Text>
          
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              onPress={() => setSelectedCategory(category.id)}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.selectedCategoryButton
              ]}
            >
              <Ionicons 
                name={category.icon} 
                size={20} 
                color={selectedCategory === category.id ? colors.background : colors.text} 
              />
              <Text style={[
                styles.categoryText,
                selectedCategory === category.id && styles.selectedCategoryText
              ]}>
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Tips List */}
        <FlatList
          data={filteredTips}
          renderItem={renderTip}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.tipsContainer}
          showsVerticalScrollIndicator={false}
        />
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
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    ...spacing.shadow.small,
  },
  backButton: {
    padding: spacing.sm,
  },
  headerTitle: {
    ...typography.styles.h3,
    color: colors.text,
  },
  searchButton: {
    padding: spacing.sm,
  },
  categoriesContainer: {
    maxHeight: 60,
    marginVertical: spacing.md,
  },
  categoriesContent: {
    paddingHorizontal: spacing.screenPadding,
    gap: spacing.sm,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.full,
    backgroundColor: colors.background,
    gap: spacing.sm,
    ...spacing.shadow.small,
  },
  selectedCategoryButton: {
    backgroundColor: colors.primary,
  },
  categoryText: {
    ...typography.styles.bodySmall,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
  },
  selectedCategoryText: {
    color: colors.background,
  },
  tipsContainer: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },
  tipCard: {
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    marginBottom: spacing.md,
    ...spacing.shadow.medium,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  tipIconContainer: {
    marginRight: spacing.md,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipInfo: {
    flex: 1,
  },
  tipTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.xs,
  },
  tipPreview: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  tipMeta: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  metaText: {
    ...typography.styles.caption,
    color: colors.textLight,
  },
  tipContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tipDescription: {
    ...typography.styles.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
  },
  stepsTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.sm,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  stepNumberText: {
    ...typography.styles.caption,
    color: colors.background,
    fontWeight: typography.fontWeight.medium,
  },
  stepText: {
    flex: 1,
    ...typography.styles.bodySmall,
    color: colors.text,
    lineHeight: typography.lineHeight.normal * typography.fontSize.sm,
  },
  tipActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: spacing.md,
    gap: spacing.md,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.md,
    backgroundColor: colors.surface,
    gap: spacing.xs,
  },
  actionButtonText: {
    ...typography.styles.bodySmall,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
});

export default TipsScreen;