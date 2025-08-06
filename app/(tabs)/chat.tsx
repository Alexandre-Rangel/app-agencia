import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  TextInput,
  IconButton,
  Avatar,
  Chip,
} from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '@/constants/theme';
import { mockChatMessages } from '@/services/mockData';
import { ChatMessage } from '@/types';

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const sendMessage = () => {
    if (newMessage.trim() === '') return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      message: newMessage.trim(),
      sender: 'client',
      timestamp: new Date().toISOString(),
      read: true,
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');
    
    // Simular resposta do agente
    setIsTyping(true);
    setTimeout(() => {
      const agentResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        message: 'Obrigado pela sua mensagem! Nossa equipe irá analisar e responder em breve.',
        sender: 'agent',
        timestamp: new Date().toISOString(),
        read: false,
      };
      setMessages(prev => [...prev, agentResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const formatMessageTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderMessage = (message: ChatMessage) => {
    const isClient = message.sender === 'client';
    
    return (
      <View
        key={message.id}
        style={[
          styles.messageContainer,
          isClient ? styles.clientMessageContainer : styles.agentMessageContainer,
        ]}
      >
        {!isClient && (
          <Avatar.Icon
            size={32}
            icon="account-tie"
            style={styles.agentAvatar}
          />
        )}
        
        <View
          style={[
            styles.messageBubble,
            isClient ? styles.clientMessage : styles.agentMessage,
          ]}
        >
          <Paragraph style={[
            styles.messageText,
            { color: isClient ? colors.surface : colors.text }
          ]}>
            {message.message}
          </Paragraph>
          
          <Paragraph style={[
            styles.messageTime,
            { color: isClient ? colors.surface + '90' : colors.textSecondary }
          ]}>
            {formatMessageTime(message.timestamp)}
          </Paragraph>
        </View>
        
        {isClient && (
          <Avatar.Icon
            size={32}
            icon="account"
            style={styles.clientAvatar}
          />
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerInfo}>
          <Avatar.Icon
            size={40}
            icon="account-tie"
            style={styles.headerAvatar}
          />
          <View style={styles.headerText}>
            <Title style={styles.headerTitle}>Consultor de Viagens</Title>
            <Paragraph style={styles.headerSubtitle}>Online agora</Paragraph>
          </View>
        </View>
        <Chip
          icon="phone"
          style={styles.callChip}
          onPress={() => console.log('Ligar para agência')}
        >
          Ligar
        </Chip>
      </View>

      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesContainer}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          {messages.map(renderMessage)}
          
          {isTyping && (
            <View style={styles.typingContainer}>
              <Avatar.Icon
                size={32}
                icon="account-tie"
                style={styles.agentAvatar}
              />
              <View style={styles.typingBubble}>
                <Paragraph style={styles.typingText}>
                  Digitando...
                </Paragraph>
              </View>
            </View>
          )}
        </ScrollView>

        <Card style={styles.inputCard}>
          <Card.Content style={styles.inputContainer}>
            <TextInput
              placeholder="Digite sua mensagem..."
              value={newMessage}
              onChangeText={setNewMessage}
              style={styles.textInput}
              mode="outlined"
              multiline
              maxLength={500}
              right={
                <TextInput.Icon
                  icon="send"
                  onPress={sendMessage}
                  disabled={newMessage.trim() === ''}
                  iconColor={newMessage.trim() ? colors.primary : colors.textSecondary}
                />
              }
            />
            
            <View style={styles.inputActions}>
              <IconButton
                icon="attachment"
                size={24}
                onPress={() => console.log('Anexar arquivo')}
                iconColor={colors.textSecondary}
              />
              <IconButton
                icon="camera"
                size={24}
                onPress={() => console.log('Enviar foto')}
                iconColor={colors.textSecondary}
              />
            </View>
          </Card.Content>
        </Card>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  headerAvatar: {
    backgroundColor: colors.primary,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: colors.success,
  },
  callChip: {
    backgroundColor: colors.primaryContainer,
  },
  chatContainer: {
    flex: 1,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 8,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 16,
    alignItems: 'flex-end',
  },
  clientMessageContainer: {
    justifyContent: 'flex-end',
  },
  agentMessageContainer: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
    marginHorizontal: 8,
  },
  clientMessage: {
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  agentMessage: {
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
    elevation: 2,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 4,
  },
  messageTime: {
    fontSize: 12,
    textAlign: 'right',
  },
  clientAvatar: {
    backgroundColor: colors.secondary,
  },
  agentAvatar: {
    backgroundColor: colors.primary,
  },
  typingContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 16,
  },
  typingBubble: {
    backgroundColor: colors.surfaceVariant,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    marginLeft: 8,
  },
  typingText: {
    fontSize: 16,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  inputCard: {
    margin: 8,
    elevation: 4,
  },
  inputContainer: {
    paddingVertical: 8,
  },
  textInput: {
    marginBottom: 8,
    maxHeight: 100,
  },
  inputActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});