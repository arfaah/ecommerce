import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import { textStyles } from '../constants/typography';
import spacing from '../constants/spacing';

const ChatScreen = ({ navigation }) => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm here to support you on your mental wellness journey. How are you feeling today?",
      isAI: true,
      timestamp: new Date(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef(null);
  const typingAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isTyping) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(typingAnimation, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(typingAnimation, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    } else {
      typingAnimation.setValue(0);
    }
  }, [isTyping]);

  const sendMessage = async () => {
    if (message.trim() === '') return;

    const userMessage = {
      id: Date.now(),
      text: message.trim(),
      isAI: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "I understand how you're feeling. It's completely normal to have these emotions. Would you like to talk more about what's on your mind?",
        "Thank you for sharing that with me. Your feelings are valid, and I'm here to listen. What would help you feel better right now?",
        "That sounds challenging. Remember that you're stronger than you think. Have you tried any breathing exercises when you feel this way?",
        "I appreciate you opening up to me. It takes courage to express your feelings. What small step could we take together today?",
        "Your mental health journey is unique to you. I'm proud of you for taking the time to check in with yourself. How can I support you today?",
      ];

      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
        isAI: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = (msg) => {
    const isAI = msg.isAI;
    
    return (
      <View key={msg.id} style={[styles.messageContainer, isAI && styles.aiMessageContainer]}>
        {isAI && (
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[colors.pastelBlue, colors.pastelBlueDark]}
              style={styles.avatar}
            >
              <Ionicons name="heart" size={20} color={colors.softWhite} />
            </LinearGradient>
          </View>
        )}
        
        <View style={[styles.messageBubble, isAI ? styles.aiBubble : styles.userBubble]}>
          <Text style={[textStyles.body, isAI ? styles.aiText : styles.userText]}>
            {msg.text}
          </Text>
          <Text style={[textStyles.caption, styles.timestamp]}>
            {formatTime(msg.timestamp)}
          </Text>
        </View>
      </View>
    );
  };

  const renderTypingIndicator = () => {
    if (!isTyping) return null;

    return (
      <View style={[styles.messageContainer, styles.aiMessageContainer]}>
        <View style={styles.avatarContainer}>
          <LinearGradient
            colors={[colors.pastelBlue, colors.pastelBlueDark]}
            style={styles.avatar}
          >
            <Ionicons name="heart" size={20} color={colors.softWhite} />
          </LinearGradient>
        </View>
        
        <View style={[styles.messageBubble, styles.aiBubble]}>
          <View style={styles.typingContainer}>
            <Animated.View
              style={[
                styles.typingDot,
                {
                  opacity: typingAnimation.interpolate({
                    inputRange: [0, 0.5, 1],
                    outputRange: [0.3, 1, 0.3],
                  }),
                },
              ]}
            />
            <Animated.View
              style={[
                styles.typingDot,
                {
                  opacity: typingAnimation.interpolate({
                    inputRange: [0, 0.3, 0.8, 1],
                    outputRange: [0.3, 0.3, 1, 0.3],
                  }),
                },
              ]}
            />
            <Animated.View
              style={[
                styles.typingDot,
                {
                  opacity: typingAnimation.interpolate({
                    inputRange: [0, 0.6, 1],
                    outputRange: [0.3, 0.3, 1],
                  }),
                },
              ]}
            />
          </View>
        </View>
      </View>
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
          
          <View style={styles.headerCenter}>
            <View style={styles.headerAvatar}>
              <LinearGradient
                colors={[colors.pastelBlue, colors.pastelBlueDark]}
                style={styles.headerAvatarGradient}
              >
                <Ionicons name="heart" size={20} color={colors.softWhite} />
              </LinearGradient>
            </View>
            <View style={styles.headerText}>
              <Text style={[textStyles.subheading, styles.headerTitle]}>
                AI Companion
              </Text>
              <Text style={[textStyles.caption, styles.headerSubtitle]}>
                Always here to listen
              </Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="ellipsis-vertical" size={20} color={colors.darkGray} />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.chatContainer}
        >
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map(renderMessage)}
            {renderTypingIndicator()}
          </ScrollView>

          {/* Input Area */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.textInput}
                placeholder="Type your message..."
                placeholderTextColor={colors.mediumGray}
                value={message}
                onChangeText={setMessage}
                multiline
                maxLength={500}
              />
              
              <TouchableOpacity style={styles.micButton}>
                <Ionicons name="mic" size={20} color={colors.pastelBlueDark} />
              </TouchableOpacity>
            </View>
            
            <TouchableOpacity
              style={[styles.sendButton, message.trim() === '' && styles.sendButtonDisabled]}
              onPress={sendMessage}
              disabled={message.trim() === ''}
            >
              <LinearGradient
                colors={message.trim() === '' 
                  ? [colors.softGray, colors.softGray] 
                  : [colors.pastelBlue, colors.pastelBlueDark]
                }
                style={styles.sendButtonGradient}
              >
                <Ionicons 
                  name="send" 
                  size={18} 
                  color={message.trim() === '' ? colors.mediumGray : colors.softWhite} 
                />
              </LinearGradient>
            </TouchableOpacity>
          </View>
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
  
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.softGray,
    backgroundColor: colors.softWhite,
  },
  
  backButton: {
    padding: spacing.xs,
  },
  
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.md,
  },
  
  headerAvatar: {
    marginRight: spacing.sm,
  },
  
  headerAvatarGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  headerText: {
    flex: 1,
  },
  
  headerTitle: {
    color: colors.darkGray,
  },
  
  headerSubtitle: {
    color: colors.mediumGray,
  },
  
  menuButton: {
    padding: spacing.xs,
  },
  
  chatContainer: {
    flex: 1,
  },
  
  messagesContainer: {
    flex: 1,
  },
  
  messagesContent: {
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
  },
  
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-end',
  },
  
  aiMessageContainer: {
    justifyContent: 'flex-start',
  },
  
  avatarContainer: {
    marginRight: spacing.sm,
  },
  
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.lg,
    ...spacing.shadows.small,
  },
  
  aiBubble: {
    backgroundColor: colors.softWhite,
    borderBottomLeftRadius: spacing.borderRadius.sm,
  },
  
  userBubble: {
    backgroundColor: colors.pastelBlue,
    borderBottomRightRadius: spacing.borderRadius.sm,
    alignSelf: 'flex-end',
  },
  
  aiText: {
    color: colors.darkGray,
    marginBottom: spacing.xs,
  },
  
  userText: {
    color: colors.softWhite,
    marginBottom: spacing.xs,
  },
  
  timestamp: {
    color: colors.mediumGray,
    fontSize: 10,
    alignSelf: 'flex-end',
  },
  
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  
  typingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.mediumGray,
    marginHorizontal: 2,
  },
  
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.screenHorizontal,
    paddingVertical: spacing.md,
    backgroundColor: colors.softWhite,
    borderTopWidth: 1,
    borderTopColor: colors.softGray,
  },
  
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.offWhite,
    borderRadius: spacing.borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    maxHeight: 100,
  },
  
  textInput: {
    flex: 1,
    fontSize: textStyles.body.fontSize,
    color: colors.darkGray,
    maxHeight: 80,
    paddingTop: spacing.xs,
  },
  
  micButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
  
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
  },
  
  sendButtonDisabled: {
    opacity: 0.6,
  },
  
  sendButtonGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default ChatScreen;