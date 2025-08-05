import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  FlatList 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const TipsScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedTip, setExpandedTip] = useState(null);

  const categories = [
    { id: 'all', name: 'All Tips', icon: 'grid' },
    { id: 'breathing', name: 'Breathing', icon: 'wind' },
    { id: 'mindfulness', name: 'Mindfulness', icon: 'sun' },
    { id: 'exercise', name: 'Exercise', icon: 'activity' },
    { id: 'sleep', name: 'Sleep', icon: 'moon' },
    { id: 'social', name: 'Social', icon: 'users' },
  ];

  const tips = [
    {
      id: 1,
      title: "4-7-8 Breathing Technique",
      category: "breathing",
      duration: "2-3 minutes",
      difficulty: "Easy",
      icon: "wind",
      color: colors.pastelBlue,
      summary: "Calm your nervous system with this simple breathing pattern.",
      steps: [
        "Sit comfortably with your back straight",
        "Exhale completely through your mouth",
        "Inhale through your nose for 4 counts",
        "Hold your breath for 7 counts",
        "Exhale through your mouth for 8 counts",
        "Repeat 3-4 times"
      ],
      benefits: ["Reduces anxiety", "Improves sleep", "Lowers stress"]
    },
    {
      id: 2,
      title: "5-Minute Mindfulness Meditation",
      category: "mindfulness",
      duration: "5 minutes",
      difficulty: "Easy",
      icon: "sun",
      color: colors.sage,
      summary: "Ground yourself in the present moment with mindful awareness.",
      steps: [
        "Find a quiet, comfortable place to sit",
        "Close your eyes and take three deep breaths",
        "Focus on your breathing naturally",
        "When thoughts arise, gently return to your breath",
        "Notice sounds, sensations, and feelings without judgment",
        "End with gratitude for this moment"
      ],
      benefits: ["Increases focus", "Reduces rumination", "Enhances emotional regulation"]
    },
    {
      id: 3,
      title: "Progressive Muscle Relaxation",
      category: "exercise",
      duration: "10-15 minutes",
      difficulty: "Medium",
      icon: "activity",
      color: colors.peach,
      summary: "Release physical tension by systematically relaxing muscle groups.",
      steps: [
        "Lie down in a comfortable position",
        "Start with your toes - tense for 5 seconds, then relax",
        "Move to your calves, thighs, abdomen",
        "Continue with arms, shoulders, and face",
        "Hold tension for 5 seconds, then release completely",
        "Notice the contrast between tension and relaxation"
      ],
      benefits: ["Reduces muscle tension", "Improves sleep quality", "Decreases anxiety"]
    },
    {
      id: 4,
      title: "Gratitude Journaling",
      category: "mindfulness",
      duration: "5-10 minutes",
      difficulty: "Easy",
      icon: "edit-3",
      color: colors.lavender,
      summary: "Shift your focus to positive aspects of your life.",
      steps: [
        "Set aside time each day, preferably evening",
        "Write down 3 things you're grateful for",
        "Be specific about why you're grateful",
        "Include small and large things alike",
        "Reflect on how these things made you feel",
        "Review your entries weekly to see patterns"
      ],
      benefits: ["Improves mood", "Enhances life satisfaction", "Strengthens relationships"]
    },
    {
      id: 5,
      title: "Digital Detox Hour",
      category: "social",
      duration: "1 hour",
      difficulty: "Medium",
      icon: "smartphone",
      color: colors.mint,
      summary: "Take a break from screens to reconnect with yourself.",
      steps: [
        "Choose a specific hour each day",
        "Turn off all digital devices",
        "Engage in offline activities you enjoy",
        "Read a book, take a walk, or have a conversation",
        "Notice how you feel without digital distractions",
        "Gradually increase the duration if comfortable"
      ],
      benefits: ["Reduces screen addiction", "Improves real-world connections", "Enhances creativity"]
    },
    {
      id: 6,
      title: "Sleep Hygiene Routine",
      category: "sleep",
      duration: "30 minutes before bed",
      difficulty: "Easy",
      icon: "moon",
      color: colors.pastelBlueDark,
      summary: "Create a calming bedtime routine for better sleep quality.",
      steps: [
        "Set a consistent bedtime and wake time",
        "Dim lights 1 hour before bed",
        "Avoid screens 30 minutes before sleep",
        "Take a warm bath or shower",
        "Practice gentle stretching or reading",
        "Keep your bedroom cool and dark"
      ],
      benefits: ["Improves sleep quality", "Reduces insomnia", "Enhances daytime energy"]
    }
  ];

  const filteredTips = selectedCategory === 'all' 
    ? tips 
    : tips.filter(tip => tip.category === selectedCategory);

  const toggleTipExpansion = (tipId) => {
    setExpandedTip(expandedTip === tipId ? null : tipId);
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryChip,
        selectedCategory === item.id && styles.selectedCategoryChip
      ]}
      onPress={() => setSelectedCategory(item.id)}
    >
      <Icon 
        name={item.icon} 
        size={16} 
        color={selectedCategory === item.id ? colors.softWhite : colors.pastelBlueDark} 
      />
      <Text 
        style={[
          styles.categoryText,
          selectedCategory === item.id && styles.selectedCategoryText
        ]}
      >
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const renderTip = ({ item }) => (
    <Card style={styles.tipCard}>
      <TouchableOpacity
        style={styles.tipHeader}
        onPress={() => toggleTipExpansion(item.id)}
        activeOpacity={0.8}
      >
        <View style={styles.tipHeaderLeft}>
          <View style={[styles.tipIcon, { backgroundColor: item.color }]}>
            <Icon name={item.icon} size={20} color={colors.charcoal} />
          </View>
          <View style={styles.tipHeaderText}>
            <Text style={styles.tipTitle}>{item.title}</Text>
            <View style={styles.tipMeta}>
              <Text style={styles.tipDuration}>{item.duration}</Text>
              <Text style={styles.tipDifficulty}>• {item.difficulty}</Text>
            </View>
          </View>
        </View>
        <Icon 
          name={expandedTip === item.id ? "chevron-up" : "chevron-down"} 
          size={20} 
          color={colors.softGray} 
        />
      </TouchableOpacity>

      <Text style={styles.tipSummary}>{item.summary}</Text>

      {expandedTip === item.id && (
        <View style={styles.expandedContent}>
          <View style={styles.stepsContainer}>
            <Text style={styles.sectionTitle}>Steps:</Text>
            {item.steps.map((step, index) => (
              <View key={index} style={styles.stepItem}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{index + 1}</Text>
                </View>
                <Text style={styles.stepText}>{step}</Text>
              </View>
            ))}
          </View>

          <View style={styles.benefitsContainer}>
            <Text style={styles.sectionTitle}>Benefits:</Text>
            <View style={styles.benefitsList}>
              {item.benefits.map((benefit, index) => (
                <View key={index} style={styles.benefitItem}>
                  <Icon name="check" size={14} color={colors.successGreen} />
                  <Text style={styles.benefitText}>{benefit}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.tipActions}>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="bookmark" size={16} color={colors.pastelBlueDark} />
              <Text style={styles.actionButtonText}>Save</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="share-2" size={16} color={colors.pastelBlueDark} />
              <Text style={styles.actionButtonText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Icon name="play" size={16} color={colors.successGreen} />
              <Text style={styles.actionButtonText}>Start</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </Card>
  );

  return (
    <GradientBackground>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.charcoal} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Wellness Tips</Text>
          <TouchableOpacity>
            <Icon name="search" size={24} color={colors.charcoal} />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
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
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.tipsList}
        />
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
  categoriesContainer: {
    marginBottom: spacing.lg,
  },
  categoriesList: {
    paddingVertical: spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.softWhite,
    borderRadius: spacing.borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    ...spacing.shadows.light,
  },
  selectedCategoryChip: {
    backgroundColor: colors.pastelBlueDark,
  },
  categoryText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.pastelBlueDark,
    fontWeight: typography.weights.medium,
    marginLeft: spacing.xs,
  },
  selectedCategoryText: {
    color: colors.softWhite,
  },
  tipsList: {
    paddingBottom: spacing.xl,
  },
  tipCard: {
    marginBottom: spacing.md,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  tipHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  tipHeaderText: {
    flex: 1,
  },
  tipTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  tipMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tipDuration: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
  },
  tipDifficulty: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    marginLeft: spacing.xs,
  },
  tipSummary: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
    lineHeight: typography.lineHeights.normal * typography.sizes.bodySmall,
    marginBottom: spacing.sm,
  },
  expandedContent: {
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    paddingTop: spacing.md,
  },
  stepsContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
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
    backgroundColor: colors.pastelBlue,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    marginTop: 2,
  },
  stepNumberText: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
  },
  stepText: {
    flex: 1,
    fontSize: typography.sizes.bodySmall,
    color: colors.charcoal,
    lineHeight: typography.lineHeights.normal * typography.sizes.bodySmall,
  },
  benefitsContainer: {
    marginBottom: spacing.lg,
  },
  benefitsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mint,
    borderRadius: spacing.borderRadius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginRight: spacing.sm,
    marginBottom: spacing.xs,
  },
  benefitText: {
    fontSize: typography.sizes.caption,
    color: colors.charcoal,
    marginLeft: spacing.xs,
    fontWeight: typography.weights.medium,
  },
  tipActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  actionButtonText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.pastelBlueDark,
    marginLeft: spacing.xs,
    fontWeight: typography.weights.medium,
  },
});

export default TipsScreen;