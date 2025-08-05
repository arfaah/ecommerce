import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const { width } = Dimensions.get('window');

const MoodTrackerScreen = ({ navigation }) => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [moodNote, setMoodNote] = useState('');
  const [sliderValue, setSliderValue] = useState(5);
  const [showSlider, setShowSlider] = useState(false);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const moods = [
    { id: 'terrible', emoji: '😢', label: 'Terrible', value: 1, color: colors.sad },
    { id: 'bad', emoji: '😔', label: 'Bad', value: 2, color: colors.anxious },
    { id: 'okay', emoji: '😐', label: 'Okay', value: 3, color: colors.mediumGray },
    { id: 'good', emoji: '😊', label: 'Good', value: 4, color: colors.calm },
    { id: 'great', emoji: '😄', label: 'Great', value: 5, color: colors.happy },
  ];

  // Sample data for the weekly chart
  const weeklyData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        data: [3, 4, 2, 5, 4, 3, 4],
        color: (opacity = 1) => `rgba(184, 212, 240, ${opacity})`,
        strokeWidth: 3,
      },
    ],
  };

  const chartConfig = {
    backgroundColor: colors.softWhite,
    backgroundGradientFrom: colors.softWhite,
    backgroundGradientTo: colors.lavenderLight,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(156, 197, 232, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(72, 72, 74, ${opacity})`,
    style: {
      borderRadius: spacing.borderRadius.lg,
    },
    propsForDots: {
      r: '6',
      strokeWidth: '2',
      stroke: colors.pastelBlueDark,
    },
  };

  const handleMoodSelect = (mood) => {
    setSelectedMood(mood);
    setSliderValue(mood.value);
    
    // Animate selection
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handleSaveMood = () => {
    // Here you would save the mood to your backend/storage
    console.log('Saving mood:', {
      mood: selectedMood,
      note: moodNote,
      sliderValue: sliderValue,
      timestamp: new Date(),
    });
    
    // Show success feedback and navigate back
    navigation.goBack();
  };

  const renderMoodOption = (mood) => {
    const isSelected = selectedMood?.id === mood.id;
    
    return (
      <TouchableOpacity
        key={mood.id}
        style={[
          styles.moodOption,
          isSelected && styles.moodOptionSelected,
          { borderColor: mood.color }
        ]}
        onPress={() => handleMoodSelect(mood)}
        activeOpacity={0.8}
      >
        <Animated.View
          style={[
            styles.moodContent,
            { transform: [{ scale: isSelected ? scaleAnim : 1 }] }
          ]}
        >
          <Text style={styles.moodEmoji}>{mood.emoji}</Text>
          <Text style={[
            textStyles.caption,
            styles.moodLabel,
            isSelected && styles.moodLabelSelected
          ]}>
            {mood.label}
          </Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const renderSlider = () => {
    if (!showSlider) return null;

    return (
      <Card style={styles.sliderCard}>
        <Text style={[textStyles.subheading, styles.sliderTitle]}>
          Rate your mood (1-10)
        </Text>
        <View style={styles.sliderContainer}>
          <Text style={[textStyles.body, styles.sliderValue]}>
            {sliderValue}/10
          </Text>
          {/* Custom slider would go here - simplified for demo */}
          <View style={styles.sliderTrack}>
            <View 
              style={[
                styles.sliderProgress,
                { width: `${(sliderValue / 10) * 100}%` }
              ]}
            />
            <TouchableOpacity 
              style={[
                styles.sliderThumb,
                { left: `${((sliderValue - 1) / 9) * 100}%` }
              ]}
            />
          </View>
          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabelText}>Terrible</Text>
            <Text style={styles.sliderLabelText}>Amazing</Text>
          </View>
        </View>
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
            Mood Tracker
          </Text>
          
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={() => setShowSlider(!showSlider)}
          >
            <Ionicons 
              name={showSlider ? "happy" : "options"} 
              size={20} 
              color={colors.pastelBlueDark} 
            />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Date Display */}
          <Card style={styles.dateCard} variant="blue">
            <View style={styles.dateContent}>
              <Ionicons name="calendar" size={20} color={colors.pastelBlueDark} />
              <Text style={[textStyles.body, styles.dateText]}>
                {new Date().toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </Text>
            </View>
          </Card>

          {/* Mood Selection */}
          <Card style={styles.moodSelectionCard}>
            <Text style={[textStyles.subheading, styles.sectionTitle]}>
              How are you feeling today?
            </Text>
            
            <View style={styles.moodsGrid}>
              {moods.map(renderMoodOption)}
            </View>
          </Card>

          {/* Slider Option */}
          {renderSlider()}

          {/* Note Input */}
          <Card style={styles.noteCard}>
            <Text style={[textStyles.subheading, styles.sectionTitle]}>
              Add a note (optional)
            </Text>
            <TextInput
              style={styles.noteInput}
              placeholder="What's on your mind? Any specific thoughts or events affecting your mood?"
              placeholderTextColor={colors.mediumGray}
              value={moodNote}
              onChangeText={setMoodNote}
              multiline
              numberOfLines={4}
              maxLength={300}
            />
            <Text style={[textStyles.caption, styles.characterCount]}>
              {moodNote.length}/300
            </Text>
          </Card>

          {/* Weekly Chart */}
          <Card style={styles.chartCard}>
            <View style={styles.chartHeader}>
              <Text style={[textStyles.subheading, styles.sectionTitle]}>
                This Week's Mood
              </Text>
              <TouchableOpacity>
                <Ionicons name="information-circle" size={20} color={colors.mediumGray} />
              </TouchableOpacity>
            </View>
            
            <LineChart
              data={weeklyData}
              width={width - 80}
              height={200}
              chartConfig={chartConfig}
              bezier
              style={styles.chart}
            />
            
            <View style={styles.chartLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendDot, { backgroundColor: colors.pastelBlueDark }]} />
                <Text style={[textStyles.caption, styles.legendText]}>
                  Daily mood average
                </Text>
              </View>
            </View>
          </Card>

          {/* Save Button */}
          <Button
            title="Save Mood Entry"
            onPress={handleSaveMood}
            disabled={!selectedMood && !showSlider}
            style={styles.saveButton}
            size="large"
          />

          {/* Quick Tips */}
          <Card style={styles.tipsCard} variant="lavender">
            <View style={styles.tipsHeader}>
              <Ionicons name="bulb" size={20} color={colors.pastelBlueDark} />
              <Text style={[textStyles.bodySmall, styles.tipsTitle]}>
                Mood Tracking Tips
              </Text>
            </View>
            <Text style={[textStyles.caption, styles.tipsText]}>
              • Track your mood at the same time each day{'\n'}
              • Be honest about how you're really feeling{'\n'}
              • Look for patterns over time{'\n'}
              • Remember that all emotions are valid
            </Text>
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
  
  toggleButton: {
    padding: spacing.xs,
  },
  
  scrollContent: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
  },
  
  dateCard: {
    marginBottom: spacing.md,
  },
  
  dateContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  dateText: {
    color: colors.darkGray,
    marginLeft: spacing.sm,
  },
  
  moodSelectionCard: {
    marginBottom: spacing.md,
  },
  
  sectionTitle: {
    color: colors.darkGray,
    marginBottom: spacing.md,
  },
  
  moodsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  
  moodOption: {
    width: '18%',
    aspectRatio: 1,
    borderRadius: spacing.borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.softGray,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    backgroundColor: colors.softWhite,
  },
  
  moodOptionSelected: {
    borderWidth: 3,
    backgroundColor: colors.lavenderLight,
    ...spacing.shadows.small,
  },
  
  moodContent: {
    alignItems: 'center',
  },
  
  moodEmoji: {
    fontSize: 24,
    marginBottom: spacing.xs,
  },
  
  moodLabel: {
    color: colors.mediumGray,
    textAlign: 'center',
    fontSize: 10,
  },
  
  moodLabelSelected: {
    color: colors.pastelBlueDark,
    fontWeight: '500',
  },
  
  sliderCard: {
    marginBottom: spacing.md,
  },
  
  sliderTitle: {
    color: colors.darkGray,
    marginBottom: spacing.md,
  },
  
  sliderContainer: {
    alignItems: 'center',
  },
  
  sliderValue: {
    color: colors.pastelBlueDark,
    fontWeight: '600',
    fontSize: 20,
    marginBottom: spacing.md,
  },
  
  sliderTrack: {
    width: '100%',
    height: 4,
    backgroundColor: colors.softGray,
    borderRadius: 2,
    position: 'relative',
    marginBottom: spacing.sm,
  },
  
  sliderProgress: {
    height: '100%',
    backgroundColor: colors.pastelBlueDark,
    borderRadius: 2,
  },
  
  sliderThumb: {
    position: 'absolute',
    top: -6,
    width: 16,
    height: 16,
    backgroundColor: colors.pastelBlueDark,
    borderRadius: 8,
    marginLeft: -8,
  },
  
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  
  sliderLabelText: {
    ...textStyles.caption,
    color: colors.mediumGray,
  },
  
  noteCard: {
    marginBottom: spacing.md,
  },
  
  noteInput: {
    backgroundColor: colors.offWhite,
    borderRadius: spacing.borderRadius.md,
    padding: spacing.md,
    fontSize: textStyles.body.fontSize,
    color: colors.darkGray,
    textAlignVertical: 'top',
    minHeight: 100,
    marginBottom: spacing.sm,
  },
  
  characterCount: {
    color: colors.mediumGray,
    textAlign: 'right',
  },
  
  chartCard: {
    marginBottom: spacing.md,
  },
  
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  
  chart: {
    marginVertical: spacing.sm,
    borderRadius: spacing.borderRadius.lg,
  },
  
  chartLegend: {
    marginTop: spacing.sm,
  },
  
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  
  legendText: {
    color: colors.mediumGray,
  },
  
  saveButton: {
    marginBottom: spacing.lg,
  },
  
  tipsCard: {
    marginBottom: spacing.md,
  },
  
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  
  tipsTitle: {
    color: colors.darkGray,
    marginLeft: spacing.sm,
    fontWeight: '500',
  },
  
  tipsText: {
    color: colors.mediumGray,
    lineHeight: 18,
  },
});

export default MoodTrackerScreen;