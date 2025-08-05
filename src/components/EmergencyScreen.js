import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Linking,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const EmergencyScreen = ({ navigation }) => {
  const [expandedCard, setExpandedCard] = useState(null);

  const emergencyContacts = [
    {
      id: 'crisis',
      title: 'Crisis Hotline',
      subtitle: '24/7 Mental Health Crisis Support',
      phone: '988',
      description: 'If you are experiencing a mental health crisis, having thoughts of suicide, or need immediate support.',
      icon: 'call',
      color: colors.error,
      priority: 'urgent'
    },
    {
      id: 'suicide',
      title: 'Suicide Prevention Lifeline',
      subtitle: 'National Suicide Prevention Lifeline',
      phone: '1-800-273-8255',
      description: 'Free, confidential support for people in distress and prevention resources.',
      icon: 'heart-circle',
      color: colors.error,
      priority: 'urgent'
    },
    {
      id: 'emergency',
      title: 'Emergency Services',
      subtitle: 'Police, Fire, Medical Emergency',
      phone: '911',
      description: 'For immediate life-threatening emergencies requiring police, fire, or medical response.',
      icon: 'medical',
      color: '#DC3545',
      priority: 'urgent'
    }
  ];

  const supportResources = [
    {
      id: 'text',
      title: 'Crisis Text Line',
      subtitle: 'Text HOME to 741741',
      phone: '741741',
      description: 'Free, 24/7 support via text message for people in crisis.',
      icon: 'chatbubble-ellipses',
      color: colors.secondary,
      isText: true
    },
    {
      id: 'samhsa',
      title: 'SAMHSA Helpline',
      subtitle: 'Substance Abuse & Mental Health',
      phone: '1-800-662-4357',
      description: 'Treatment referral and information service for mental health and substance use disorders.',
      icon: 'information-circle',
      color: colors.primary
    },
    {
      id: 'domestic',
      title: 'Domestic Violence Hotline',
      subtitle: 'National Domestic Violence Hotline',
      phone: '1-800-799-7233',
      description: '24/7 confidential support for domestic violence survivors.',
      icon: 'shield-checkmark',
      color: colors.accent
    },
    {
      id: 'veterans',
      title: 'Veterans Crisis Line',
      subtitle: 'Support for Veterans',
      phone: '1-800-273-8255',
      description: 'Free, confidential support for veterans in crisis and their families.',
      icon: 'star',
      color: colors.success
    }
  ];

  const handleCall = (phone, title) => {
    Alert.alert(
      `Call ${title}?`,
      `This will call ${phone}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call', 
          onPress: () => Linking.openURL(`tel:${phone}`),
          style: 'default'
        }
      ]
    );
  };

  const handleText = (number) => {
    Linking.openURL(`sms:${number}`);
  };

  const toggleCard = (cardId) => {
    setExpandedCard(expandedCard === cardId ? null : cardId);
  };

  const renderEmergencyContact = (contact, index) => {
    const isExpanded = expandedCard === contact.id;
    
    return (
      <Animatable.View
        key={contact.id}
        animation="fadeInUp"
        delay={index * 100}
        style={[styles.contactCard, contact.priority === 'urgent' && styles.urgentCard]}
      >
        <TouchableOpacity
          onPress={() => toggleCard(contact.id)}
          style={styles.contactHeader}
        >
          <View style={[styles.contactIcon, { backgroundColor: contact.color }]}>
            <Ionicons name={contact.icon} size={24} color={colors.background} />
          </View>
          
          <View style={styles.contactInfo}>
            <Text style={styles.contactTitle}>{contact.title}</Text>
            <Text style={styles.contactSubtitle}>{contact.subtitle}</Text>
            <Text style={styles.contactPhone}>{contact.phone}</Text>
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
            style={styles.contactContent}
          >
            <Text style={styles.contactDescription}>{contact.description}</Text>
          </Animatable.View>
        )}
        
        <View style={styles.contactActions}>
          {contact.isText ? (
            <TouchableOpacity
              style={[styles.actionButton, styles.textButton]}
              onPress={() => handleText(contact.phone)}
            >
              <Ionicons name="chatbubble" size={20} color={colors.background} />
              <Text style={styles.actionButtonText}>Text Now</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: contact.color }]}
              onPress={() => handleCall(contact.phone, contact.title)}
            >
              <Ionicons name="call" size={20} color={colors.background} />
              <Text style={styles.actionButtonText}>Call Now</Text>
            </TouchableOpacity>
          )}
        </View>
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
          
          <Text style={styles.headerTitle}>Emergency Help</Text>
          
          <View style={styles.headerRight} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Warning Banner */}
          <Animatable.View 
            animation="fadeInDown" 
            delay={200}
            style={styles.warningBanner}
          >
            <View style={styles.warningIcon}>
              <Ionicons name="warning" size={24} color={colors.error} />
            </View>
            <View style={styles.warningContent}>
              <Text style={styles.warningTitle}>Immediate Danger?</Text>
              <Text style={styles.warningText}>
                If you are in immediate danger or having thoughts of self-harm, please call emergency services immediately.
              </Text>
            </View>
          </Animatable.View>

          {/* Emergency Contacts */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={400}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>Emergency Contacts</Text>
            <Text style={styles.sectionSubtitle}>
              These services provide immediate crisis support
            </Text>
            
            {emergencyContacts.map((contact, index) => 
              renderEmergencyContact(contact, index)
            )}
          </Animatable.View>

          {/* Support Resources */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={600}
            style={styles.section}
          >
            <Text style={styles.sectionTitle}>Support Resources</Text>
            <Text style={styles.sectionSubtitle}>
              Additional help and information services
            </Text>
            
            {supportResources.map((contact, index) => 
              renderEmergencyContact(contact, index + emergencyContacts.length)
            )}
          </Animatable.View>

          {/* Safety Planning */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={800}
            style={styles.safetySection}
          >
            <View style={styles.safetyHeader}>
              <Ionicons name="shield-checkmark" size={24} color={colors.success} />
              <Text style={styles.safetyTitle}>Create a Safety Plan</Text>
            </View>
            
            <Text style={styles.safetyDescription}>
              A safety plan is a personalized plan that helps you stay safe when you're having thoughts of suicide or self-harm.
            </Text>
            
            <TouchableOpacity style={styles.safetyButton}>
              <Text style={styles.safetyButtonText}>Learn More</Text>
              <Ionicons name="arrow-forward" size={16} color={colors.primary} />
            </TouchableOpacity>
          </Animatable.View>

          {/* Important Notice */}
          <Animatable.View 
            animation="fadeInUp" 
            delay={1000}
            style={styles.noticeSection}
          >
            <Text style={styles.noticeTitle}>Important Notice</Text>
            <Text style={styles.noticeText}>
              This app is not a substitute for professional medical advice, diagnosis, or treatment. 
              If you are experiencing a mental health emergency, please contact emergency services or a mental health professional immediately.
            </Text>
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
  headerRight: {
    width: 40, // Balance the header
  },
  scrollContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingBottom: spacing.xl,
  },
  warningBanner: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    marginVertical: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.error,
    ...spacing.shadow.small,
  },
  warningIcon: {
    marginRight: spacing.md,
    marginTop: spacing.xs,
  },
  warningContent: {
    flex: 1,
  },
  warningTitle: {
    ...typography.styles.body,
    color: colors.error,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  warningText: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.styles.h4,
    color: colors.text,
    marginBottom: spacing.xs,
  },
  sectionSubtitle: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  contactCard: {
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    marginBottom: spacing.md,
    ...spacing.shadow.medium,
  },
  urgentCard: {
    borderWidth: 2,
    borderColor: colors.error,
  },
  contactHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  contactIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.xs,
  },
  contactSubtitle: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  contactPhone: {
    ...typography.styles.body,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
  contactContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  contactDescription: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
  },
  contactActions: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    borderRadius: spacing.borderRadius.lg,
    gap: spacing.sm,
  },
  textButton: {
    backgroundColor: colors.secondary,
  },
  actionButtonText: {
    ...typography.styles.button,
    color: colors.background,
  },
  safetySection: {
    backgroundColor: colors.background,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.xl,
    ...spacing.shadow.small,
  },
  safetyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  safetyTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.semibold,
  },
  safetyDescription: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.md,
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
  },
  safetyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: spacing.xs,
  },
  safetyButtonText: {
    ...typography.styles.bodySmall,
    color: colors.primary,
    fontWeight: typography.fontWeight.medium,
  },
  noticeSection: {
    backgroundColor: colors.surface,
    borderRadius: spacing.borderRadius.lg,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  noticeTitle: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.semibold,
    marginBottom: spacing.sm,
  },
  noticeText: {
    ...typography.styles.bodySmall,
    color: colors.textSecondary,
    lineHeight: typography.lineHeight.relaxed * typography.fontSize.sm,
  },
});

export default EmergencyScreen;