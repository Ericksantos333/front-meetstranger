import React, {
  useState,
  useRef,
  useEffect,
} from 'react';

import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import {
  useRouter,
  useLocalSearchParams,
} from 'expo-router';

import { useChat } from '../../hooks/useChat';

import { ChatMessage } from '../../components/ChatMessage';

import { chatRoomStyles as styles } from '../../styles/screens/chatRoomStyles';

const categories = [
  {
    id: 'movies',
    name: 'Filmes',
    icon: '🎬',
  },

  {
    id: 'games',
    name: 'Jogos',
    icon: '🎮',
  },

  {
    id: 'series',
    name: 'Séries',
    icon: '📺',
  },
];

export default function ChatRoom() {
  const router = useRouter();

  const { category } =
    useLocalSearchParams<{
      category: string;
    }>();

  const categoryInfo = categories.find(
    (cat) => cat.id === category
  );

  const [inputText, setInputText] =
    useState('');

  const flatListRef =
    useRef<FlatList>(null);

  const {
    messages,
    isConnected,
    isMatching,
    partnerName,
    sendMessage,
    findNewPartner,
  } = useChat(category || 'movies');

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({
          animated: true,
        });
      }, 50);
    }
  }, [messages]);

  const handleSendMessage = () => {
    if (inputText.trim() === '')
      return;

    sendMessage(inputText);

    setInputText('');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : 'height'
      }
      keyboardVerticalOffset={
        Platform.OS === 'android'
          ? -85
          : 0
      }
    >
      <View style={styles.container}>
        {/* HEADER */}
        <View style={styles.header}>
          {/* BOTÃO SAIR */}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => router.back()}
          >
            <Text style={styles.headerButtonText}>
              Sair
            </Text>
          </TouchableOpacity>

          {/* CENTRO HEADER */}
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              {categoryInfo?.icon}{' '}
              {categoryInfo?.name}
            </Text>

            <Text style={styles.connectionStatus}>
              {isConnected
                ? `Conectado com ${partnerName}`
                : isMatching
                ? 'Procurando parceiro...'
                : ''}
            </Text>
          </View>

          {/* NOVO PARCEIRO */}
          <TouchableOpacity
            style={styles.headerButton}
            onPress={findNewPartner}
          >
            <Text style={styles.headerButtonText}>
              Novo
            </Text>
          </TouchableOpacity>
        </View>

        {/* LISTA DE MENSAGENS */}
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ChatMessage message={item} />
          )}
          showsVerticalScrollIndicator={false}
          style={styles.messagesList}
          contentContainerStyle={
            styles.messagesContent
          }
        />

        {/* INPUT */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Digite sua mensagem..."
            placeholderTextColor="#999999"
            multiline
            maxLength={500}
          />

          <TouchableOpacity
            style={[
              styles.sendButton,

              (!isConnected ||
                inputText.trim() === '') &&
                styles.sendButtonDisabled,
            ]}
            onPress={handleSendMessage}
            disabled={
              !isConnected ||
              inputText.trim() === ''
            }
          >
            <Text style={styles.sendButtonText}>
              →
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}