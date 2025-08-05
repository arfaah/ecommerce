import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';

const { width } = Dimensions.get('window');

const ChatScreen = ({ navigation }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello! I'm here to support you on your mental wellness journey. How are you feeling today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const scrollViewRef = useRef();

  const botResponses = [
    "I understand how you're feeling. It's completely normal to have ups and downs.",
    "Thank you for sharing that with me. Your feelings are valid and important.",
    "That sounds challenging. Remember, you're stronger than you think.",
    "I'm here to listen. Would you like to talk more about what's on your mind?",
    "It's great that you're taking time to reflect on your emotions. That's a positive step.",
    "Remember to be kind to yourself. Self-compassion is an important part of mental wellness."
  ];

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const sendMessage = () => {
    if (inputText.trim()) {
      const newUserMessage = {
        id: messages.length + 1,
        text: inputText.trim(),
        isBot: false,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, newUserMessage]);
      setInputText('');

      // Simulate bot response
      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          text: botResponses[Math.floor(Math.random() * botResponses.length)],
          isBot: true,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botResponse]);
      }, 1000);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In a real app, you would implement voice recording functionality here
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputText("I'm feeling a bit anxious today...");
      }, 2000);
    }
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderMessage = (message, index) => {
    return (
      <Animatable.View
        key={message.id}
        animation="fadeInUp"
        delay={index * 100}
        style={[
          styles.messageContainer,
          message.isBot ? styles.botMessageContainer : styles.userMessageContainer
        ]}
      >
        {message.isBot && (
          <View style={styles.botAvatar}>
            <Ionicons name="heart" size={20} color={colors.primary} />
          </View>
        )}
        
        <View style={[
          styles.messageBubble,
          message.isBot ? styles.botBubble : styles.userBubble
        ]}>
          <Text style={[
            styles.messageText,
            message.isBot ? styles.botMessageText : styles.userMessageText
          ]}>
            {message.text}
          </Text>
          <Text style={[
            styles.messageTime,
            message.isBot ? styles.botMessageTime : styles.userMessageTime
          ]}>
            {formatTime(message.timestamp)}
          </Text>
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
          
          <View style={styles.headerCenter}>
            <View style={styles.assistantAvatar}>
              <Ionicons name="heart" size={24} color={colors.primary} />
            </View>
            <View style={styles.headerText}>
              <Text style={styles.assistantName}>AI Assistant</Text>
              <Text style={styles.assistantStatus}>Online • Here to help</Text>
            </View>
          </View>
          
          <TouchableOpacity style={styles.menuButton}>
            <Ionicons name="ellipsis-vertical" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          {/* Messages */}
          <ScrollView
            ref={scrollViewRef}
            style={styles.messagesContainer}
            contentContainerStyle={styles.messagesContent}
            showsVerticalScrollIndicator={false}
          >
            {messages.map((message, index) => renderMessage(message, index))}
          </ScrollView>

          {/* Input Area */}
          <View style={styles.inputArea}>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.textInput}
                placeholder="Type your message..."
                placeholderTextColor={colors.textLight}
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={500}
              />
              
              <View style={styles.inputActions}>
                <TouchableOpacity
                  style={[
                    styles.voiceButton,
                    isRecording && styles.recordingButton
                  ]}
                  onPress={toggleRecording}
                >
                  <Ionicons 
                    name={isRecording ? "stop" : "mic"} 
                    size={20} 
                    color={isRecording ? colors.background : colors.primary} 
                  />
                </TouchableOpacity>
                
                <TouchableOpacity
                  style={[
                    styles.sendButton,
                    inputText.trim() && styles.sendButtonActive
                  ]}
                  onPress={sendMessage}
                  disabled={!inputText.trim()}
                >
                  <Ionicons 
                    name="send" 
                    size={20} 
                    color={inputText.trim() ? colors.background : colors.textLight} 
                  />
                </TouchableOpacity>
              </View>
            </View>
            
            {isRecording && (
              <Animatable.View
                animation="pulse"
                iterationCount="infinite"
                style={styles.recordingIndicator}
              >
                <View style={styles.recordingDot} />
                <Text style={styles.recordingText}>Listening...</Text>
              </Animatable.View>
            )}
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
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    ...spacing.shadow.small,
  },
  backButton: {
    padding: spacing.sm,
    marginRight: spacing.sm,
  },
  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  assistantAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  assistantName: {
    ...typography.styles.body,
    color: colors.text,
    fontWeight: typography.fontWeight.medium,
  },
  assistantStatus: {
    ...typography.styles.caption,
    color: colors.success,
  },
  menuButton: {
    padding: spacing.sm,
  },
  keyboardView: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.md,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-end',
  },
  botMessageContainer: {
    justifyContent: 'flex-start',
  },
  userMessageContainer: {
    justifyContent: 'flex-end',
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    ...spacing.shadow.small,
  },
  messageBubble: {
    maxWidth: width * 0.75,
    borderRadius: spacing.borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    ...spacing.shadow.small,
  },
  botBubble: {
    backgroundColor: colors.background,
    borderBottomLeftRadius: spacing.borderRadius.sm,
  },
  userBubble: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: spacing.borderRadius.sm,
  },
  messageText: {
    ...typography.styles.chatBubble,
    marginBottom: spacing.xs,
  },
  botMessageText: {
    color: colors.text,
  },
  userMessageText: {
    color: colors.background,
  },
  messageTime: {
    ...typography.styles.caption,
    fontSize: 10,
  },
  botMessageTime: {
    color: colors.textLight,
  },
  userMessageTime: {
    color: colors.background,
    opacity: 0.7,
  },
  inputArea: {
    paddingHorizontal: spacing.screenPadding,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: colors.surface,
    borderRadius: spacing.borderRadius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    ...spacing.shadow.small,
  },
  textInput: {
    flex: 1,
    ...typography.styles.body,
    color: colors.text,
    maxHeight: 100,
    paddingVertical: spacing.sm,
  },
  inputActions: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  voiceButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
    ...spacing.shadow.small,
  },
  recordingButton: {
    backgroundColor: colors.error,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonActive: {
    backgroundColor: colors.primary,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: spacing.sm,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
    marginRight: spacing.sm,
  },
  recordingText: {
    ...typography.styles.caption,
    color: colors.error,
  },
});

export default ChatScreen;