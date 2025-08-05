import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const EmergencyScreen = ({ navigation }) => {
  const [expandedResource, setExpandedResource] = useState(null);

  const emergencyContacts = [
    {
      id: 'suicide-prevention',
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 free and confidential support for people in distress',
      icon: 'call',
      color: colors.emergency,
      urgent: true,
    },
    {
      id: 'crisis-text',
      name: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free, 24/7 crisis support via text message',
      icon: 'chatbubble',
      color: colors.emergency,
      urgent: true,
    },
    {
      id: 'emergency-services',
      name: 'Emergency Services',
      number: '911',
      description: 'For immediate life-threatening emergencies',
      icon: 'medical',
      color: colors.emergency,
      urgent: true,
    },
  ];

  const supportResources = [
    {
      id: 'nami',
      name: 'NAMI Helpline',
      number: '1-800-950-6264',
      description: 'National Alliance on Mental Illness support and information',
      website: 'https://nami.org',
      hours: 'Mon-Fri 10am-10pm ET',
      icon: 'information-circle',
      color: colors.pastelBlueDark,
    },
    {
      id: 'samhsa',
      name: 'SAMHSA National Helpline',
      number: '1-800-662-4357',
      description: 'Treatment referral and information service',
      website: 'https://samhsa.gov',
      hours: '24/7 365 days a year',
      icon: 'library',
      color: colors.lavender,
    },
    {
      id: 'veterans',
      name: 'Veterans Crisis Line',
      number: '1-800-273-8255',
      description: 'Support for veterans and their families',
      website: 'https://veteranscrisisline.net',
      hours: '24/7',
      icon: 'shield',
      color: colors.mintGreen,
    },
    {
      id: 'lgbtq',
      name: 'The Trevor Project',
      number: '1-866-488-7386',
      description: 'Crisis support for LGBTQ+ youth',
      website: 'https://thetrevorproject.org',
      hours: '24/7',
      icon: 'heart',
      color: colors.softPink,
    },
  ];

  const copingStrategies = [
    {
      id: 'breathing',
      title: 'Deep Breathing',
      description: 'Take slow, deep breaths to calm your nervous system',
      steps: ['Breathe in for 4 counts', 'Hold for 4 counts', 'Exhale for 6 counts', 'Repeat 5 times'],
      icon: 'fitness',
    },
    {
      id: 'grounding',
      title: '5-4-3-2-1 Technique',
      description: 'Ground yourself using your five senses',
      steps: ['5 things you can see', '4 things you can touch', '3 things you can hear', '2 things you can smell', '1 thing you can taste'],
      icon: 'eye',
    },
    {
      id: 'safe-space',
      title: 'Find a Safe Space',
      description: 'Move to a comfortable, secure environment',
      steps: ['Go to a quiet room', 'Sit or lie down comfortably', 'Dim the lights if possible', 'Remove any stressors'],
      icon: 'home',
    },
  ];

  const handleCall = (number) => {
    // Remove any non-numeric characters for calling
    const cleanNumber = number.replace(/[^\d]/g, '');
    
    Alert.alert(
      'Make Call',
      `Call ${number}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => Linking.openURL(`tel:${cleanNumber}`)
        }
      ]
    );
  };

  const handleWebsite = (website) => {
    Linking.openURL(website);
  };

  const renderEmergencyContact = (contact) => (
    <Card key={contact.id} style={[styles.emergencyCard, { borderLeftColor: contact.color }]}>
      <View style={styles.emergencyHeader}>
        <View style={[styles.emergencyIcon, { backgroundColor: contact.color }]}>
          <Ionicons name={contact.icon} size={24} color={colors.softWhite} />
        </View>
        <View style={styles.emergencyInfo}>
          <Text style={[textStyles.subheading, styles.emergencyName]}>
            {contact.name}
          </Text>
          <Text style={[textStyles.body, styles.emergencyNumber]}>
            {contact.number}
          </Text>
          <Text style={[textStyles.bodySmall, styles.emergencyDescription]}>
            {contact.description}
          </Text>
        </View>
      </View>
      
      <View style={styles.emergencyActions}>
        <Button
          title="Call Now"
          onPress={() => handleCall(contact.number)}
          style={[styles.callButton, { backgroundColor: contact.color }]}
          size="small"
        />
      </View>
    </Card>
  );

  const renderSupportResource = (resource) => (
    <Card key={resource.id} style={styles.resourceCard}>
      <View style={styles.resourceHeader}>
        <View style={[styles.resourceIcon, { backgroundColor: resource.color }]}>
          <Ionicons name={resource.icon} size={20} color={colors.softWhite} />
        </View>
        <View style={styles.resourceInfo}>
          <Text style={[textStyles.bodySmall, styles.resourceName]}>
            {resource.name}
          </Text>
          <Text style={[textStyles.caption, styles.resourceHours]}>
            {resource.hours}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.expandButton}
          onPress={() => setExpandedResource(
            expandedResource === resource.id ? null : resource.id
          )}
        >
          <Ionicons 
            name={expandedResource === resource.id ? "chevron-up" : "chevron-down"} 
            size={16} 
            color={colors.mediumGray} 
          />
        </TouchableOpacity>
      </View>
      
      {expandedResource === resource.id && (
        <View style={styles.resourceExpanded}>
          <Text style={[textStyles.bodySmall, styles.resourceDescription]}>
            {resource.description}
          </Text>
          <View style={styles.resourceActions}>
            <Button
              title="Call"
              variant="outline"
              onPress={() => handleCall(resource.number)}
              style={styles.resourceButton}
              size="small"
            />
            {resource.website && (
              <Button
                title="Website"
                variant="secondary"
                onPress={() => handleWebsite(resource.website)}
                style={styles.resourceButton}
                size="small"
              />
            )}
          </View>
        </View>
      )}
    </Card>
  );

  const renderCopingStrategy = (strategy) => (
    <Card key={strategy.id} style={styles.strategyCard} variant="lavender">
      <View style={styles.strategyHeader}>
        <Ionicons name={strategy.icon} size={20} color={colors.pastelBlueDark} />
        <Text style={[textStyles.bodySmall, styles.strategyTitle]}>
          {strategy.title}
        </Text>
      </View>
      <Text style={[textStyles.caption, styles.strategyDescription]}>
        {strategy.description}
      </Text>
      <View style={styles.strategySteps}>
        {strategy.steps.map((step, index) => (
          <Text key={index} style={[textStyles.caption, styles.strategyStep]}>
            • {step}
          </Text>
        ))}
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.softWhite, colors.softPink + '20']}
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
            Emergency Help
          </Text>
          
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Crisis Alert */}
          <Card style={styles.alertCard}>
            <View style={styles.alertContent}>
              <Ionicons name="warning" size={32} color={colors.emergency} />
              <View style={styles.alertText}>
                <Text style={[textStyles.subheading, styles.alertTitle]}>
                  In Crisis?
                </Text>
                <Text style={[textStyles.body, styles.alertDescription]}>
                  If you're having thoughts of self-harm or suicide, please reach out for help immediately. You are not alone.
                </Text>
              </View>
            </View>
          </Card>

          {/* Emergency Contacts */}
          <View style={styles.section}>
            <Text style={[textStyles.heading, styles.sectionTitle]}>
              Emergency Contacts
            </Text>
            <Text style={[textStyles.bodySmall, styles.sectionSubtitle]}>
              Available 24/7 for immediate crisis support
            </Text>
            
            {emergencyContacts.map(renderEmergencyContact)}
          </View>

          {/* Quick Coping Strategies */}
          <View style={styles.section}>
            <Text style={[textStyles.heading, styles.sectionTitle]}>
              Quick Coping Strategies
            </Text>
            <Text style={[textStyles.bodySmall, styles.sectionSubtitle]}>
              Try these techniques while waiting for help
            </Text>
            
            <View style={styles.strategiesGrid}>
              {copingStrategies.map(renderCopingStrategy)}
            </View>
          </View>

          {/* Additional Resources */}
          <View style={styles.section}>
            <Text style={[textStyles.heading, styles.sectionTitle]}>
              Additional Support Resources
            </Text>
            <Text style={[textStyles.bodySmall, styles.sectionSubtitle]}>
              Organizations that provide ongoing mental health support
            </Text>
            
            {supportResources.map(renderSupportResource)}
          </View>

          {/* Safety Planning */}
          <Card style={styles.safetyCard}>
            <View style={styles.safetyHeader}>
              <Ionicons name="shield-checkmark" size={24} color={colors.success} />
              <Text style={[textStyles.subheading, styles.safetyTitle]}>
                Create a Safety Plan
              </Text>
            </View>
            <Text style={[textStyles.body, styles.safetyDescription]}>
              Having a safety plan can help you stay safe during difficult times. Consider:
            </Text>
            <View style={styles.safetyList}>
              <Text style={[textStyles.bodySmall, styles.safetyItem]}>
                • Identifying warning signs and triggers
              </Text>
              <Text style={[textStyles.bodySmall, styles.safetyItem]}>
                • Listing coping strategies that work for you
              </Text>
              <Text style={[textStyles.bodySmall, styles.safetyItem]}>
                • Having trusted contacts readily available
              </Text>
              <Text style={[textStyles.bodySmall, styles.safetyItem]}>
                • Removing or securing means of self-harm
              </Text>
            </View>
            <Button
              title="Learn More About Safety Planning"
              variant="outline"
              onPress={() => handleWebsite('https://suicidepreventionlifeline.org/help-yourself/safety-planning/')}
              style={styles.safetyButton}
              size="small"
            />
          </Card>

          {/* Disclaimer */}
          <Card style={styles.disclaimerCard} variant="transparent">
            <Text style={[textStyles.caption, styles.disclaimerText]}>
              This app is not a substitute for professional medical advice, diagnosis, or treatment. 
              If you are experiencing a medical emergency, please call 911 immediately.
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
  
  headerSpacer: {
    width: 40,
  },
  
  scrollContent: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
  },
  
  alertCard: {
    backgroundColor: colors.emergency + '10',
    borderLeftWidth: 4,
    borderLeftColor: colors.emergency,
    marginBottom: spacing.lg,
  },
  
  alertContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  
  alertText: {
    flex: 1,
    marginLeft: spacing.md,
  },
  
  alertTitle: {
    color: colors.emergency,
    marginBottom: spacing.xs,
  },
  
  alertDescription: {
    color: colors.darkGray,
    lineHeight: 20,
  },
  
  section: {
    marginBottom: spacing.xl,
  },
  
  sectionTitle: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  sectionSubtitle: {
    color: colors.mediumGray,
    marginBottom: spacing.lg,
  },
  
  emergencyCard: {
    marginBottom: spacing.md,
    borderLeftWidth: 4,
  },
  
  emergencyHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  
  emergencyIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  
  emergencyInfo: {
    flex: 1,
  },
  
  emergencyName: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  emergencyNumber: {
    color: colors.emergency,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  
  emergencyDescription: {
    color: colors.mediumGray,
    lineHeight: 18,
  },
  
  emergencyActions: {
    alignItems: 'flex-start',
  },
  
  callButton: {
    minWidth: 100,
  },
  
  strategiesGrid: {
    gap: spacing.md,
  },
  
  strategyCard: {
    marginBottom: spacing.sm,
  },
  
  strategyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  
  strategyTitle: {
    color: colors.darkGray,
    fontWeight: '500',
    marginLeft: spacing.sm,
  },
  
  strategyDescription: {
    color: colors.mediumGray,
    marginBottom: spacing.sm,
  },
  
  strategySteps: {
    gap: spacing.xs,
  },
  
  strategyStep: {
    color: colors.darkGray,
    lineHeight: 16,
  },
  
  resourceCard: {
    marginBottom: spacing.sm,
  },
  
  resourceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  resourceIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  
  resourceInfo: {
    flex: 1,
  },
  
  resourceName: {
    color: colors.darkGray,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  
  resourceHours: {
    color: colors.mediumGray,
  },
  
  expandButton: {
    padding: spacing.xs,
  },
  
  resourceExpanded: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.softGray,
  },
  
  resourceDescription: {
    color: colors.mediumGray,
    marginBottom: spacing.md,
    lineHeight: 18,
  },
  
  resourceActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  
  resourceButton: {
    flex: 1,
  },
  
  safetyCard: {
    backgroundColor: colors.success + '10',
    borderLeftWidth: 4,
    borderLeftColor: colors.success,
    marginBottom: spacing.lg,
  },
  
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  
  safetyTitle: {
    color: colors.success,
    marginLeft: spacing.sm,
  },
  
  safetyDescription: {
    color: colors.darkGray,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
  
  safetyList: {
    marginBottom: spacing.md,
  },
  
  safetyItem: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
    lineHeight: 18,
  },
  
  safetyButton: {
    alignSelf: 'flex-start',
  },
  
  disclaimerCard: {
    backgroundColor: colors.offWhite,
    marginBottom: spacing.md,
  },
  
  disclaimerText: {
    color: colors.mediumGray,
    textAlign: 'center',
    lineHeight: 16,
    fontStyle: 'italic',
  },
});

export default EmergencyScreen;