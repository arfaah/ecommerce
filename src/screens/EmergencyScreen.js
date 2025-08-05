import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  Linking,
  Alert 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import GradientBackground from '../components/GradientBackground';
import Card from '../components/Card';
import Button from '../components/Button';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const EmergencyScreen = ({ navigation }) => {
  const [selectedCountry, setSelectedCountry] = useState('US');

  const emergencyContacts = {
    US: [
      {
        name: "National Suicide Prevention Lifeline",
        number: "988",
        description: "24/7 free and confidential support for people in distress",
        type: "call"
      },
      {
        name: "Crisis Text Line",
        number: "741741",
        description: "Text HOME to connect with a crisis counselor",
        type: "text"
      },
      {
        name: "SAMHSA National Helpline",
        number: "1-800-662-4357",
        description: "Treatment referral and information service",
        type: "call"
      },
      {
        name: "National Domestic Violence Hotline",
        number: "1-800-799-7233",
        description: "24/7 confidential support for domestic violence survivors",
        type: "call"
      }
    ],
    UK: [
      {
        name: "Samaritans",
        number: "116123",
        description: "Free 24/7 emotional support for anyone in distress",
        type: "call"
      },
      {
        name: "Crisis Text Line UK",
        number: "85258",
        description: "Text SHOUT for 24/7 crisis support",
        type: "text"
      }
    ],
    CA: [
      {
        name: "Talk Suicide Canada",
        number: "1-833-456-4566",
        description: "24/7 bilingual support for people contemplating suicide",
        type: "call"
      },
      {
        name: "Kids Help Phone",
        number: "1-800-668-6868",
        description: "24/7 support for young people",
        type: "call"
      }
    ]
  };

  const quickActions = [
    {
      id: 'breathing',
      title: 'Breathing Exercise',
      subtitle: 'Calm yourself now',
      icon: 'wind',
      color: colors.pastelBlue,
      action: () => {
        // Navigate to breathing exercise
        Alert.alert('Breathing Exercise', 'Starting 4-7-8 breathing technique...');
      }
    },
    {
      id: 'grounding',
      title: '5-4-3-2-1 Grounding',
      subtitle: 'Ground yourself',
      icon: 'anchor',
      color: colors.sage,
      action: () => {
        Alert.alert(
          '5-4-3-2-1 Grounding Technique',
          'Name:\n• 5 things you can see\n• 4 things you can touch\n• 3 things you can hear\n• 2 things you can smell\n• 1 thing you can taste'
        );
      }
    },
    {
      id: 'emergency_chat',
      title: 'Talk to AI Now',
      subtitle: 'Immediate support',
      icon: 'message-circle',
      color: colors.peach,
      action: () => {
        navigation.navigate('Chat');
      }
    }
  ];

  const selfCareReminders = [
    {
      icon: 'heart',
      text: 'You are not alone in this',
      color: colors.coral
    },
    {
      icon: 'sun',
      text: 'This feeling will pass',
      color: colors.warmGold
    },
    {
      icon: 'shield',
      text: 'You are safe right now',
      color: colors.successGreen
    },
    {
      icon: 'users',
      text: 'People care about you',
      color: colors.pastelBlueDark
    }
  ];

  const handleCall = (number) => {
    Alert.alert(
      'Call for Help',
      `Are you sure you want to call ${number}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Call Now', 
          style: 'default',
          onPress: () => Linking.openURL(`tel:${number}`)
        }
      ]
    );
  };

  const handleText = (number) => {
    Linking.openURL(`sms:${number}`);
  };

  const renderEmergencyContact = (contact, index) => (
    <Card key={index} style={styles.contactCard}>
      <View style={styles.contactHeader}>
        <View style={styles.contactInfo}>
          <Text style={styles.contactName}>{contact.name}</Text>
          <Text style={styles.contactNumber}>{contact.number}</Text>
          <Text style={styles.contactDescription}>{contact.description}</Text>
        </View>
        <View style={styles.contactActions}>
          {contact.type === 'call' ? (
            <TouchableOpacity
              style={[styles.contactButton, styles.callButton]}
              onPress={() => handleCall(contact.number)}
            >
              <Icon name="phone" size={20} color={colors.softWhite} />
              <Text style={styles.contactButtonText}>Call</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={[styles.contactButton, styles.textButton]}
              onPress={() => handleText(contact.number)}
            >
              <Icon name="message-square" size={20} color={colors.softWhite} />
              <Text style={styles.contactButtonText}>Text</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </Card>
  );

  return (
    <GradientBackground>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.charcoal} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Emergency Help</Text>
          <View style={styles.headerRight}>
            <Icon name="shield" size={24} color={colors.emergencyRed} />
          </View>
        </View>

        {/* Crisis Alert */}
        <Card style={styles.crisisAlert}>
          <View style={styles.alertHeader}>
            <Icon name="alert-triangle" size={24} color={colors.emergencyRed} />
            <Text style={styles.alertTitle}>If you're in immediate danger</Text>
          </View>
          <Text style={styles.alertText}>
            Call emergency services (911, 999, 112) immediately
          </Text>
          <Button
            title="Call Emergency Services"
            onPress={() => handleCall('911')}
            variant="emergency"
            style={styles.emergencyButton}
          />
        </Card>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Relief</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionCard, { backgroundColor: action.color }]}
                onPress={action.action}
                activeOpacity={0.8}
              >
                <Icon name={action.icon} size={24} color={colors.charcoal} />
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Self-Care Reminders */}
        <Card style={styles.remindersCard}>
          <Text style={styles.sectionTitle}>Remember</Text>
          {selfCareReminders.map((reminder, index) => (
            <View key={index} style={styles.reminderItem}>
              <View style={[styles.reminderIcon, { backgroundColor: reminder.color }]}>
                <Icon name={reminder.icon} size={16} color={colors.softWhite} />
              </View>
              <Text style={styles.reminderText}>{reminder.text}</Text>
            </View>
          ))}
        </Card>

        {/* Country Selection */}
        <View style={styles.countrySelection}>
          <Text style={styles.sectionTitle}>Crisis Helplines</Text>
          <View style={styles.countryButtons}>
            {Object.keys(emergencyContacts).map((country) => (
              <TouchableOpacity
                key={country}
                style={[
                  styles.countryButton,
                  selectedCountry === country && styles.selectedCountryButton
                ]}
                onPress={() => setSelectedCountry(country)}
              >
                <Text
                  style={[
                    styles.countryButtonText,
                    selectedCountry === country && styles.selectedCountryButtonText
                  ]}
                >
                  {country}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Emergency Contacts */}
        <View style={styles.contactsContainer}>
          {emergencyContacts[selectedCountry].map(renderEmergencyContact)}
        </View>

        {/* Additional Resources */}
        <Card style={styles.resourcesCard}>
          <Text style={styles.sectionTitle}>Additional Resources</Text>
          
          <TouchableOpacity style={styles.resourceItem}>
            <Icon name="globe" size={20} color={colors.pastelBlueDark} />
            <View style={styles.resourceText}>
              <Text style={styles.resourceTitle}>Mental Health Resources</Text>
              <Text style={styles.resourceDescription}>Find local mental health services</Text>
            </View>
            <Icon name="external-link" size={16} color={colors.softGray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.resourceItem}>
            <Icon name="users" size={20} color={colors.pastelBlueDark} />
            <View style={styles.resourceText}>
              <Text style={styles.resourceTitle}>Support Groups</Text>
              <Text style={styles.resourceDescription}>Connect with peer support</Text>
            </View>
            <Icon name="external-link" size={16} color={colors.softGray} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.resourceItem}>
            <Icon name="book-open" size={20} color={colors.pastelBlueDark} />
            <View style={styles.resourceText}>
              <Text style={styles.resourceTitle}>Crisis Resources</Text>
              <Text style={styles.resourceDescription}>Learn about crisis intervention</Text>
            </View>
            <Icon name="external-link" size={16} color={colors.softGray} />
          </TouchableOpacity>
        </Card>

        {/* Safety Note */}
        <View style={styles.safetyNote}>
          <Icon name="lock" size={16} color={colors.softGray} />
          <Text style={styles.safetyText}>
            Your privacy is important. All calls and texts are confidential.
          </Text>
        </View>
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
  headerRight: {
    width: 24,
    alignItems: 'center',
  },
  crisisAlert: {
    backgroundColor: colors.cream,
    borderLeftWidth: 4,
    borderLeftColor: colors.emergencyRed,
    marginBottom: spacing.lg,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  alertTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.emergencyRed,
    marginLeft: spacing.sm,
  },
  alertText: {
    fontSize: typography.sizes.body,
    color: colors.charcoal,
    marginBottom: spacing.md,
    lineHeight: typography.lineHeights.normal * typography.sizes.body,
  },
  emergencyButton: {
    backgroundColor: colors.emergencyRed,
  },
  quickActionsContainer: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: typography.sizes.h5,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickActionCard: {
    width: '48%',
    padding: spacing.md,
    borderRadius: spacing.borderRadius.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    ...spacing.shadows.light,
  },
  quickActionTitle: {
    fontSize: typography.sizes.bodySmall,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    textAlign: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  quickActionSubtitle: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    textAlign: 'center',
  },
  remindersCard: {
    marginBottom: spacing.lg,
    backgroundColor: colors.lavenderLight,
  },
  reminderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  reminderIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  reminderText: {
    fontSize: typography.sizes.body,
    color: colors.charcoal,
    fontWeight: typography.weights.medium,
    flex: 1,
  },
  countrySelection: {
    marginBottom: spacing.lg,
  },
  countryButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  countryButton: {
    backgroundColor: colors.softWhite,
    borderRadius: spacing.borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    marginHorizontal: spacing.xs,
    ...spacing.shadows.light,
  },
  selectedCountryButton: {
    backgroundColor: colors.pastelBlueDark,
  },
  countryButtonText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.pastelBlueDark,
    fontWeight: typography.weights.semiBold,
  },
  selectedCountryButtonText: {
    color: colors.softWhite,
  },
  contactsContainer: {
    marginBottom: spacing.lg,
  },
  contactCard: {
    marginBottom: spacing.md,
  },
  contactHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  contactInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  contactName: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  contactNumber: {
    fontSize: typography.sizes.h5,
    fontWeight: typography.weights.bold,
    color: colors.emergencyRed,
    marginBottom: spacing.xs,
  },
  contactDescription: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
    lineHeight: typography.lineHeights.normal * typography.sizes.bodySmall,
  },
  contactActions: {
    alignItems: 'flex-end',
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadows.light,
  },
  callButton: {
    backgroundColor: colors.emergencyRed,
  },
  textButton: {
    backgroundColor: colors.pastelBlueDark,
  },
  contactButtonText: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softWhite,
    fontWeight: typography.weights.semiBold,
    marginLeft: spacing.xs,
  },
  resourcesCard: {
    marginBottom: spacing.lg,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  resourceText: {
    flex: 1,
    marginLeft: spacing.sm,
  },
  resourceTitle: {
    fontSize: typography.sizes.body,
    fontWeight: typography.weights.medium,
    color: colors.charcoal,
    marginBottom: spacing.xs,
  },
  resourceDescription: {
    fontSize: typography.sizes.bodySmall,
    color: colors.softGray,
  },
  safetyNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  safetyText: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    textAlign: 'center',
    marginLeft: spacing.sm,
    fontStyle: 'italic',
  },
});

export default EmergencyScreen;