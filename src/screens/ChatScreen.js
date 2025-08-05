import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import GradientBackground from '../components/GradientBackground';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const ChatScreen = ({ navigation }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm Serenity, your AI mental health companion. How are you feeling today? I'm here to listen and support you.",
      isUser: false,
      timestamp: new Date(),
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef();

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputText.trim(),
        isUser: true,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, newMessage]);
      setInputText('');
      setIsTyping(true);

      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          text: getAIResponse(inputText.trim()),
          isUser: false,
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, aiResponse]);
        setIsTyping(false);
      }, 1500);
    }
  };

  const getAIResponse = (userMessage) => {
    const responses = [
      "I understand how you're feeling. It's completely normal to have these emotions. Can you tell me more about what's been on your mind?",
      "Thank you for sharing that with me. Your feelings are valid, and I'm here to support you through this.",
      "That sounds challenging. Remember that it's okay to take things one step at a time. What's one small thing that might help you feel better right now?",
      "I hear you. Sometimes just talking about our feelings can be the first step toward feeling better. How has your day been overall?",
      "It's brave of you to reach out and share your thoughts. What kind of support would be most helpful for you right now?"
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const renderMessage = (message) => (
    <View
      key={message.id}
      style={[
        styles.messageContainer,
        message.isUser ? styles.userMessageContainer : styles.aiMessageContainer
      ]}
    >
      {!message.isUser && (
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Icon name="heart" size={16} color={colors.pastelBlueDark} />
          </View>
        </View>
      )}
      
      <View
        style={[
          styles.messageBubble,
          message.isUser ? styles.userBubble : styles.aiBubble
        ]}
      >
        <Text
          style={[
            styles.messageText,
            message.isUser ? styles.userMessageText : styles.aiMessageText
          ]}
        >
          {message.text}
        </Text>
        <Text style={styles.timestamp}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </Text>
      </View>
    </View>
  );

  const renderTypingIndicator = () => (
    <View style={[styles.messageContainer, styles.aiMessageContainer]}>
      <View style={styles.avatarContainer}>
        <View style={styles.avatar}>
          <Icon name="heart" size={16} color={colors.pastelBlueDark} />
        </View>
      </View>
      <View style={[styles.messageBubble, styles.aiBubble, styles.typingBubble]}>
        <View style={styles.typingIndicator}>
          <View style={[styles.typingDot, { animationDelay: '0ms' }]} />
          <View style={[styles.typingDot, { animationDelay: '150ms' }]} />
          <View style={[styles.typingDot, { animationDelay: '300ms' }]} />
        </View>
      </View>
    </View>
  );

  return (
    <GradientBackground>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-left" size={24} color={colors.charcoal} />
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <View style={styles.headerAvatar}>
              <Icon name="heart" size={20} color={colors.pastelBlueDark} />
            </View>
            <View>
              <Text style={styles.headerTitle}>Serenity AI</Text>
              <Text style={styles.headerSubtitle}>Always here to listen</Text>
            </View>
          </View>
          <TouchableOpacity>
            <Icon name="more-vertical" size={24} color={colors.charcoal} />
          </TouchableOpacity>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.messagesContent}
        >
          {messages.map(renderMessage)}
          {isTyping && renderTypingIndicator()}
        </ScrollView>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              value={inputText}
              onChangeText={setInputText}
              placeholder="Type your message..."
              placeholderTextColor={colors.softGray}
              multiline
              maxLength={500}
            />
            <TouchableOpacity style={styles.micButton}>
              <Icon name="mic" size={20} color={colors.pastelBlueDark} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={sendMessage}
            disabled={!inputText.trim()}
          >
            <Icon name="send" size={20} color={colors.softWhite} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </GradientBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.screenPadding,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.md,
    backgroundColor: colors.softWhite,
    ...spacing.shadows.light,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: spacing.md,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.lavenderLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  headerTitle: {
    fontSize: typography.sizes.h6,
    fontWeight: typography.weights.semiBold,
    color: colors.charcoal,
  },
  headerSubtitle: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: spacing.screenPadding,
  },
  messagesContent: {
    paddingVertical: spacing.md,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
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
    backgroundColor: colors.lavenderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: spacing.borderRadius.lg,
  },
  userBubble: {
    backgroundColor: colors.pastelBlue,
    borderBottomRightRadius: spacing.borderRadius.sm,
  },
  aiBubble: {
    backgroundColor: colors.softWhite,
    borderBottomLeftRadius: spacing.borderRadius.sm,
    ...spacing.shadows.light,
  },
  messageText: {
    fontSize: typography.sizes.body,
    lineHeight: typography.lineHeights.normal * typography.sizes.body,
    marginBottom: spacing.xs,
  },
  userMessageText: {
    color: colors.charcoal,
  },
  aiMessageText: {
    color: colors.charcoal,
  },
  timestamp: {
    fontSize: typography.sizes.caption,
    color: colors.softGray,
    alignSelf: 'flex-end',
  },
  typingBubble: {
    paddingVertical: spacing.md,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.softGray,
    marginHorizontal: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.md,
    backgroundColor: colors.softWhite,
    ...spacing.shadows.light,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.lavenderLight,
    borderRadius: spacing.borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
  },
  textInput: {
    flex: 1,
    fontSize: typography.sizes.body,
    color: colors.charcoal,
    maxHeight: 100,
    textAlignVertical: 'top',
  },
  micButton: {
    padding: spacing.sm,
    marginLeft: spacing.sm,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.pastelBlueDark,
    alignItems: 'center',
    justifyContent: 'center',
    ...spacing.shadows.light,
  },
  sendButtonDisabled: {
    backgroundColor: colors.lightGray,
  },
});

export default ChatScreen;