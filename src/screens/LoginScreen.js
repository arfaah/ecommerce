import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Onboarding');
    }, 1500);
  };

  const toggleAuthMode = () => {
    setIsLogin(!isLogin);
    setEmail('');
    setPassword('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.lavenderLight, colors.pastelBlueLight, colors.softWhite]}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Header Section */}
            <View style={styles.header}>
              <View style={styles.iconContainer}>
                <Ionicons name="heart" size={40} color={colors.pastelBlueDark} />
              </View>
              <Text style={[textStyles.hero, styles.title]}>
                Mindful
              </Text>
              <Text style={[textStyles.subheading, styles.subtitle]}>
                Your AI Mental Health Companion
              </Text>
              <Text style={[textStyles.body, styles.description]}>
                A safe space for your mental wellness journey
              </Text>
            </View>

            {/* Auth Form */}
            <Card style={styles.formCard} shadow="large">
              <Text style={[textStyles.heading, styles.formTitle]}>
                {isLogin ? 'Welcome Back' : 'Create Account'}
              </Text>
              <Text style={[textStyles.bodySmall, styles.formSubtitle]}>
                {isLogin 
                  ? 'Continue your wellness journey' 
                  : 'Start your path to better mental health'
                }
              </Text>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={colors.mediumGray}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.inputLabel}>Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput
                    style={[styles.input, styles.passwordInput]}
                    placeholder="Enter your password"
                    placeholderTextColor={colors.mediumGray}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                  <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Ionicons
                      name={showPassword ? 'eye-off' : 'eye'}
                      size={20}
                      color={colors.mediumGray}
                    />
                  </TouchableOpacity>
                </View>
              </View>

              {isLogin && (
                <TouchableOpacity style={styles.forgotPassword}>
                  <Text style={[textStyles.bodySmall, styles.forgotPasswordText]}>
                    Forgot Password?
                  </Text>
                </TouchableOpacity>
              )}

              <Button
                title={isLogin ? 'Sign In' : 'Create Account'}
                onPress={handleAuth}
                loading={loading}
                style={styles.authButton}
                size="large"
              />

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={[textStyles.caption, styles.dividerText]}>or</Text>
                <View style={styles.dividerLine} />
              </View>

              <Button
                title="Continue with Google"
                variant="outline"
                onPress={() => {}}
                style={styles.socialButton}
                size="large"
              />

              <TouchableOpacity
                style={styles.switchMode}
                onPress={toggleAuthMode}
              >
                <Text style={[textStyles.body, styles.switchModeText]}>
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <Text style={styles.switchModeLink}>
                    {isLogin ? 'Sign Up' : 'Sign In'}
                  </Text>
                </Text>
              </TouchableOpacity>
            </Card>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={[textStyles.caption, styles.footerText]}>
                By continuing, you agree to our Terms of Service and Privacy Policy
              </Text>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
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
  
  keyboardView: {
    flex: 1,
  },
  
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.screenVertical,
  },
  
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
    paddingTop: spacing.lg,
  },
  
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.softWhite,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    ...spacing.shadows.medium,
  },
  
  title: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  subtitle: {
    color: colors.pastelBlueDark,
    marginBottom: spacing.sm,
  },
  
  description: {
    color: colors.mediumGray,
    textAlign: 'center',
    maxWidth: 280,
  },
  
  formCard: {
    marginBottom: spacing.lg,
  },
  
  formTitle: {
    color: colors.darkGray,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  
  formSubtitle: {
    color: colors.mediumGray,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  
  inputContainer: {
    marginBottom: spacing.md,
  },
  
  inputLabel: {
    ...textStyles.bodySmall,
    color: colors.darkGray,
    marginBottom: spacing.xs,
    fontWeight: '500',
  },
  
  input: {
    backgroundColor: colors.offWhite,
    borderRadius: spacing.borderRadius.md,
    padding: spacing.inputPadding,
    fontSize: textStyles.body.fontSize,
    color: colors.darkGray,
    borderWidth: 1,
    borderColor: colors.softGray,
  },
  
  passwordContainer: {
    position: 'relative',
  },
  
  passwordInput: {
    paddingRight: 50,
  },
  
  eyeIcon: {
    position: 'absolute',
    right: spacing.md,
    top: spacing.inputPadding,
  },
  
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: spacing.lg,
  },
  
  forgotPasswordText: {
    color: colors.pastelBlueDark,
  },
  
  authButton: {
    marginBottom: spacing.lg,
  },
  
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.softGray,
  },
  
  dividerText: {
    color: colors.mediumGray,
    paddingHorizontal: spacing.md,
  },
  
  socialButton: {
    marginBottom: spacing.lg,
  },
  
  switchMode: {
    alignItems: 'center',
  },
  
  switchModeText: {
    color: colors.mediumGray,
    textAlign: 'center',
  },
  
  switchModeLink: {
    color: colors.pastelBlueDark,
    fontWeight: '500',
  },
  
  footer: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  
  footerText: {
    color: colors.mediumGray,
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default LoginScreen;