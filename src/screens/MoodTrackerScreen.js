import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  Dimensions 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import { LineChart } from 'react-native-chart-kit';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width } = Dimensions.get('window');

const MoodTrackerScreen = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState('');
  const [showChart, setShowChart] = useState(false);

  const moods = [
    { key: 'verySad', emoji: '😢', label: 'Very Sad', value: 1, color: colors.mood.verySad },
    { key: 'sad', emoji: '😔', label: 'Sad', value: 2, color: colors.mood.sad },
    { key: 'neutral', emoji: '😐', label: 'Okay', value: 3, color: colors.mood.neutral },
    { key: 'happy', emoji: '😊', label: 'Good', value: 4, color: colors.mood.happy },
    { key: 'veryHappy', emoji: '😄', label: 'Amazing', value: 5, color: colors.mood.veryHappy },
  ];

  // Sample data for the weekly chart
  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [{
      data: [3, 4, 2, 4, 5, 3, 4],
      strokeWidth: 3,
      color: (opacity = 1) => `rgba(155, 181, 214, ${opacity})`,
    }],
  };

  const chartConfig = {
    backgroundColor: colors.softWhite,
    backgroundGradientFrom: colors.softWhite,
    backgroundGradientTo: colors.lavenderLight,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(44, 62, 80, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(127, 140, 141, ${opacity})`,
    style: {
      borderRadius: spacing.borderRadius.lg,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: colors.pastelBlueDark,
    },
  };

  const saveMood = () => {
    if (selectedMood) {
      // In a real app, this would save to backend/local storage
      console.log('Saving mood:', selectedMood, moodNote);
      navigation.goBack();
    }
  };

  const getMoodIntensity = (value) => {
    const intensity = (value - 1) / 4; // Convert 1-5 to 0-1
    return intensity;
  };

  return (
    <GradientBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.charcoal} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Mood Tracker</Text>
          <TouchableOpacity onPress={() => setShowChart(!showChart)}>
            <Icon name="bar-chart-2" size={24} color={colors.charcoal} />
          </TouchableOpacity>
        </View>

        {!showChart ? (
          <>
            {/* Mood Selection */}
            <Card style={styles.moodSelectionCard}>
              <Text style={styles.sectionTitle}>How are you feeling right now?</Text>
              <Text style={styles.sectionSubtitle}>
                Select the emoji that best represents your current mood
              </Text>

              <View style={styles.moodGrid}>
                {moods.map((mood) => (
                  <TouchableOpacity
                    key={mood.key}
                    style={[
                      styles.moodOption,
                      selectedMood?.key === mood.key && styles.selectedMoodOption,
                      { borderColor: mood.color }
                    ]}
                    onPress={() => setSelectedMood(mood)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.moodEmoji}>{mood.emoji}</Text>
                    <Text style={styles.moodLabel}>{mood.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              {selectedMood && (
                <View style={styles.selectedMoodDisplay}>
                  <View style={styles.moodIntensityBar}>
                    <View 
                      style={[
                        styles.moodIntensityFill, 
                        { 
                          width: `${getMoodIntensity(selectedMood.value) * 100}%`,
                          backgroundColor: selectedMood.color 
                        }
                      ]} 
                    />
                  </View>
                  <Text style={styles.selectedMoodText}>
                    You're feeling {selectedMood.label.toLowerCase()} today
                  </Text>
                </View>
              )}
            </Card>

            {/* Mood Note */}
            <Card style={styles.noteCard}>
              <Text style={styles.sectionTitle}>Add a note (optional)</Text>
              <Text style={styles.sectionSubtitle}>
                What's contributing to how you feel today?
              </Text>

              <TextInput
                style={styles.noteInput}
                value={moodNote}
                onChangeText={setMoodNote}
                placeholder="I'm feeling this way because..."
                placeholderTextColor={colors.softGray}
                multiline
                maxLength={200}
                textAlignVertical="top"
              />
              <Text style={styles.characterCount}>{moodNote.length}/200</Text>
            </Card>

            {/* Quick Mood Factors */}
            <Card style={styles.factorsCard}>
              <Text style={styles.sectionTitle}>What's affecting your mood?</Text>
              <View style={styles.factorsGrid}>
                {['Work', 'Sleep', 'Exercise', 'Social', 'Health', 'Weather'].map((factor) => (
                  <TouchableOpacity key={factor} style={styles.factorChip}>
                    <Text style={styles.factorText}>{factor}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </Card>

            {/* Save Button */}
            <View style={styles.saveButtonContainer}>
              <Button
                title="Save Mood Entry"
                onPress={saveMood}
                variant="primary"
                size="large"
                disabled={!selectedMood}
                style={styles.saveButton}
              />
            </View>
          </>
        ) : (
          /* Weekly Chart View */
          <Card style={styles.chartCard}>
            <View style={styles.chartHeader}>
              <Text style={styles.sectionTitle}>Your Week at a Glance</Text>
              <Text style={styles.sectionSubtitle}>
                Track your mood patterns over time
              </Text>
            </View>

            <LineChart
              data={weeklyData}
              width={width - 60}
              height={220}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
              withInnerLines={false}
              withOuterLines={false}
              withVerticalLabels={true}
              withHorizontalLabels={true}
              fromZero={true}
              segments={4}
            />

            {/* Mood Legend */}
            <View style={styles.moodLegend}>
              <Text style={styles.legendTitle}>Mood Scale</Text>
              <View style={styles.legendItems}>
                {moods.map((mood) => (
                  <View key={mood.key} style={styles.legendItem}>
                    <View style={[styles.legendDot, { backgroundColor: mood.color }]} />
                    <Text style={styles.legendText}>{mood.value} - {mood.label}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Insights */}
            <View style={styles.insightsContainer}>
              <Text style={styles.insightTitle}>Weekly Insights</Text>
              <Text style={styles.insightText}>
                📈 Your mood has been trending upward this week
              </Text>
              <Text style={styles.insightText}>
                ⭐ Friday was your best day with a mood rating of 5
              </Text>
              <Text style={styles.insightText}>
                💪 You've been consistent with tracking - keep it up!
              </Text>
            </View>
          </Card>
        )}
      </ScrollView>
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
  moodSelectionCard: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.h5,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.sm,
  },
  sectionSubtitle: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
    marginBottom: spacing.lg,
    lineHeight: typography.lineHeights.normal * typography.sizes.bodySmall,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  moodOption: {
    width: '18%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: spacing.borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.lightGray,
    marginBottom: spacing.md,
    backgroundColor: colors.cream,
  },
  selectedMoodOption: {
    borderWidth: 3,
    backgroundColor: colors.softWhite,
    ...spacing.shadows.medium,
  },
  moodEmoji: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  moodLabel: {
    fontSize: typography.sizes.caption,
    color: colors.charcoal,
    textAlign: 'center',
    fontWeight: typography.weights.medium,
  },
  selectedMoodDisplay: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  moodIntensityBar: {
    width: '100%',
    height: 8,
    backgroundColor: colors.lightGray,
    borderRadius: 4,
    marginBottom: spacing.sm,
  },
  moodIntensityFill: {
    height: '100%',
    borderRadius: 4,
  },
  selectedMoodText: {
    fontSize: typography.sizes.body,
    color: colors.charcoal,
    fontWeight: typography.weights.medium,
  },
  noteCard: {
    marginBottom: spacing.lg,
  },
  noteInput: {
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: spacing.borderRadius.md,
    padding: spacing.md,
    fontSize: typography.sizes.body,
    color: colors.charcoal,
    minHeight: 100,
    backgroundColor: colors.cream,
  },
  characterCount: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    textAlign: 'right',
    marginTop: spacing.sm,
  },
  factorsCard: {
    marginBottom: spacing.lg,
  },
  factorsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  factorChip: {
    backgroundColor: colors.lavenderLight,
    borderRadius: spacing.borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  factorText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.pastelBlueDark,
    fontWeight: typography.weights.medium,
  },
  saveButtonContainer: {
    paddingBottom: spacing.xl,
  },
  saveButton: {
    width: '100%',
  },
  chartCard: {
    marginBottom: spacing.xl,
    alignItems: 'center',
  },
  chartHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  chart: {
    marginVertical: spacing.md,
    borderRadius: spacing.borderRadius.lg,
  },
  moodLegend: {
    marginTop: spacing.lg,
    width: '100%',
  },
  legendTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.sm,
  },
  legendItems: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: spacing.md,
    marginBottom: spacing.xs,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: spacing.xs,
  },
  legendText: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
  },
  insightsContainer: {
    marginTop: spacing.lg,
    width: '100%',
  },
  insightTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.sm,
  },
  insightText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
    marginBottom: spacing.xs,
    lineHeight: typography.lineHeights.normal * typography.sizes.bodySmall,
  },
});

export default MoodTrackerScreen;