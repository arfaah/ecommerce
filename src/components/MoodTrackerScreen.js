import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { LineChart } from 'react-native-chart-kit';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width } = Dimensions.get('window');

const MoodTrackerScreen = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(3);
  const [moodNote, setMoodNote] = useState('');
  const [selectedDay, setSelectedDay] = useState(new Date().getDay());

  const moods = [
    { value: 1, emoji: '😢', label: 'Very Low', color: colors.mood.poor },
    { value: 2, emoji: '😔', label: 'Low', color: colors.mood.low },
    { value: 3, emoji: '😐', label: 'Neutral', color: colors.mood.neutral },
    { value: 4, emoji: '🙂', label: 'Good', color: colors.mood.good },
    { value: 5, emoji: '😊', label: 'Excellent', color: colors.mood.excellent }
  ];

  // Sample data for the past week
  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [3, 4, 2, 4, 5, 3, 4],
        color: (opacity = 1) => `rgba(177, 156, 217, ${opacity})`,
        strokeWidth: 3
      }
    ]
  };

  const chartConfig = {
    backgroundColor: colors.background,
    backgroundGradientFrom: colors.background,
    backgroundGradientTo: colors.surfaceLight,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(177, 156, 217, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(74, 68, 88, ${opacity})`,
    style: {
      borderRadius: spacing.borderRadius.lg,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: colors.primary
    },
    propsForBackgroundLines: {
      strokeDasharray: '',
      stroke: colors.border,
      strokeWidth: 1
    }
  };

  const saveMoodEntry = () => {
    // In a real app, you would save this to a database
    console.log('Saving mood entry:', {
      mood: selectedMood,
      note: moodNote,
      date: new Date()
    });
    
    // Show success message and navigate back
    navigation.goBack();
  };

  const getMoodFromValue = (value) => {
    return moods.find(mood => mood.value === value);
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
          
          <Text style={styles.headerTitle}>Mood Tracker</Text>
          
          <TouchableOpacity style={styles.historyButton}>
            <Ionicons name="calendar-outline" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Current Date */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={200}
            style={styles.dateContainer}
          >
            <Text style={styles.dateText}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </Text>
          </Animatable.View>

          {/* Mood Selection */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={400}
            style={styles.moodSection}
          >
            <Text style={styles.sectionTitle}>How are you feeling today?</Text>
            
            <View style={styles.moodEmojis}>
              {moods.map((mood) => (
                <TouchableOpacity
                  key={mood.value}
                  style={[
                    styles.moodOption,
                    selectedMood === mood.value && styles.selectedMoodOption
                  ]}
                  onPress={() => setSelectedMood(mood.value)}
                >
                  <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                  <Text style={[
                    styles.moodLabel,
                    selectedMood === mood.value && styles.selectedMoodLabel
                  ]}>
                    {mood.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* Mood Slider */}
            <View style={styles.sliderContainer}>
              <Text style={styles.sliderLabel}>Fine-tune your mood</Text>
              <View style={styles.sliderTrack}>
                <View style={[
                  styles.sliderFill,
                  { 
                    width: `${(selectedMood / 5) * 100}%`,
                    backgroundColor: getMoodFromValue(selectedMood)?.color
                  }
                ]} />
                <View style={styles.sliderThumb} />
              </View>
              <View style={styles.sliderLabels}>
                <Text style={styles.sliderEndLabel}>1</Text>
                <Text style={styles.sliderEndLabel}>5</Text>
              </View>
            </View>
          </Animatable.View>

          {/* Notes Section */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={600}
            style={styles.notesSection}
          >
            <Text style={styles.sectionTitle}>Add a note (optional)</Text>
            <View style={styles.noteInputContainer}>
              <TextInput
                style={styles.noteInput}
                placeholder="What's on your mind? How was your day?"
                placeholderTextColor={colors.textLight}
                value={moodNote}
                onChangeText={setMoodNote}
                multiline
                maxLength={200}
              />
              <Text style={styles.characterCount}>{moodNote.length}/200</Text>
            </View>
          </Animatable.View>

          {/* Weekly Chart */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={800}
            style={styles.chartSection}
          >
            <Text style={styles.sectionTitle}>Your Week at a Glance</Text>
            <View style={styles.chartContainer}>
              <LineChart
                data={weeklyData}
                width={width - spacing.screenPadding * 2}
                height={200}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
                withDots={true}
                withShadow={false}
                withInnerLines={true}
                withOuterLines={false}
              />
            </View>
          </Animatable.View>

          {/* Insights */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={1000}
            style={styles.insightsSection}
          >
            <Text style={styles.sectionTitle}>Weekly Insights</Text>
            <View style={styles.insightCard}>
              <View style={styles.insightIcon}>
                <Ionicons name="trending-up" size={20} color={colors.success} />
              </View>
              <View style={styles.insightText}>
                <Text style={styles.insightTitle}>Positive Trend</Text>
                <Text style={styles.insightSubtitle}>
                  Your mood has improved by 15% this week. Keep it up!
                </Text>
              </View>
            </View>
          </Animatable.View>

          {/* Save Button */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={1200}
            style={styles.saveButtonContainer}
          >
            <TouchableOpacity style={styles.saveButton} onPress={saveMoodEntry}>
              <LinearGradient
                colors={[colors.primary, colors.primaryDark]}
                style={styles.saveButtonGradient}
              >
                <Text style={styles.saveButtonText}>Save Entry</Text>
                <Ionicons name="checkmark" size={20} color={colors.background} />
              </LinearGradient>
            </TouchableOpacity>
          </Animatable.View>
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
  historyButton: {
    padding: spacing.sm,
  },
  scrollContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },
  dateContainer: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  dateText: {
    ...typography.styles.body,
    color: colors.textSecondary,
  },
  moodSection: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.styles.h4,
    color: colors.text,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  moodEmojis: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  moodOption: {
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: spacing.borderRadius.lg,
    backgroundColor: colors.background,
    width: (width - spacing.screenPadding * 2 - spacing.md * 4) / 5,
    ...spacing.shadow.small,
  },
  selectedMoodOption: {
    backgroundColor: colors.primary,
    transform: [{ scale: 1.1 }],
  },
  moodEmoji: {
    fontSize: 32,
    marginBottom: spacing.sm,
  },
  moodLabel: {
    ...typography.styles.caption,
    color: colors.text,
    textAlign: 'center',
  },
  selectedMoodLabel: {
    color: colors.background,
    fontWeight: typography.fontWeight.medium,
  },
  sliderContainer: {
    alignItems: 'center',
  },
  sliderLabel: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  sliderTrack: {
    width: width - spacing.screenPadding * 4,
    height: 6,
    backgroundColor: colors.border,
    borderRadius: 3,
    position: 'relative',
    marginBottom: spacing.sm,
  },
  sliderFill: {
    height: '100%',
    borderRadius: 3,
  },
  sliderThumb: {
    position: 'absolute',
    right: -6,
    top: -3,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.primary,
  },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width - spacing.screenPadding * 4,
  },
  sliderEndLabel: {
    ...typography.styles.caption,
    color: colors.textLight,
  },
  notesSection: {
    marginBottom: spacing.xl,
  },
  noteInputContainer: {
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    ...spacing.shadow.small,
  },
  noteInput: {
    ...typography.styles.body,
    color: colors.text,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  characterCount: {
    ...typography.styles.caption,
    color: colors.textLight,
    textAlign: 'right',
    marginTop: spacing.sm,
  },
  chartSection: {
    marginBottom: spacing.xl,
  },
  chartContainer: {
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.sm,
    ...spacing.shadow.medium,
  },
  chart: {
    borderRadius: spacing.borderRadius.lg,
  },
  insightsSection: {
    marginBottom: spacing.xl,
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    ...spacing.shadow.small,
  },
  insightIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  insightText: {
    flex: 1,
  },
  insightTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.xs,
  },
  insightSubtitle: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
  },
  saveButtonContainer: {
    marginBottom: spacing.lg,
  },
  saveButton: {
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadow.medium,
  },
  saveButtonGradient: {
    height: 56,
    borderRadius: spacing.borderRadius.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    ...typography.styles.button,
    color: colors.background,
    marginRight: spacing.sm,
  },
});

export default MoodTrackerScreen;