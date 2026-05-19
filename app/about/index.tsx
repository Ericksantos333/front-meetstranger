import React from 'react';

import {
  Text,
  View,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

import { useRouter } from 'expo-router';

import { homeStyles as styles } from '../../styles/screens/homeStyles';

export default function About() {
  const router = useRouter();

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#0A0A0A',
      }}
      contentContainerStyle={{
        padding: 24,
      }}
    >
      {/* HEADER */}
      <View
        style={{
          marginTop: 40,
          marginBottom: 30,
        }}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={{
            backgroundColor: '#FFD600',
            alignSelf: 'flex-start',
            paddingHorizontal: 18,
            paddingVertical: 10,
            borderRadius: 12,
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              color: '#000',
              fontWeight: '700',
            }}
          >
            ← Voltar
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            color: '#FFD600',
            fontSize: 32,
            fontWeight: '800',
            marginBottom: 10,
          }}
        >
          Sobre o topicloop 🔥
        </Text>

        <Text
          style={{
            color: '#B3B3B3',
            fontSize: 16,
            lineHeight: 24,
          }}
        >
          Conheça mais sobre o aplicativo
        </Text>
      </View>

      {/* CARD PRINCIPAL */}
      <View
        style={{
          backgroundColor: '#1A1A1A',
          borderRadius: 20,
          padding: 24,
          borderWidth: 1,
          borderColor: '#2A2A2A',
          marginBottom: 24,
        }}
      >
        <Text
          style={{
            color: '#FFD600',
            fontSize: 22,
            fontWeight: '700',
            marginBottom: 16,
          }}
        >
          O que é o topicloop?
        </Text>

        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 16,
            lineHeight: 28,
          }}
        >
          O MeetStranger é um aplicativo de
          encontros privados que conecta pessoas
          do mundo todo para conversas casuais,
          divertidas e anônimas.
        </Text>

        <Text
          style={{
            color: '#B3B3B3',
            fontSize: 15,
            lineHeight: 26,
            marginTop: 20,
          }}
        >
          Com uma interface moderna e intuitiva,
          os usuários podem conversar sobre
          filmes, jogos, séries e diversos outros
          temas em tempo real.
        </Text>
      </View>

      {/* FEATURES */}
      <View
        style={{
          backgroundColor: '#1A1A1A',
          borderRadius: 20,
          padding: 24,
          borderWidth: 1,
          borderColor: '#2A2A2A',
        }}
      >
        <Text
          style={{
            color: '#FFD600',
            fontSize: 22,
            fontWeight: '700',
            marginBottom: 20,
          }}
        >
          Recursos ⚡
        </Text>

        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 16,
            marginBottom: 14,
          }}
        >
          🎬 Conversas sobre filmes
        </Text>

        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 16,
            marginBottom: 14,
          }}
        >
          🎮 Chats sobre jogos
        </Text>

        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 16,
            marginBottom: 14,
          }}
        >
          📺 Discussões sobre séries
        </Text>

        <Text
          style={{
            color: '#FFFFFF',
            fontSize: 16,
          }}
        >
          🔒 Conversas privadas e seguras
        </Text>
      </View>
    </ScrollView>
  );
}