import React from 'react';
import { Text, View, Image } from 'react-native';
import { useRouter } from 'expo-router';

import { Button } from '../../components/Button';
import { homeStyles as styles } from '../../styles/screens/homeStyles';

export default function Home() {
  const router = useRouter();

  // IR PARA CHAT
  const handleStartChat = () => {
    router.push('/chat/select');
  };

  // IR PARA SOBRE
  const handleAbout = () => {
    router.push('/about');
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Image
          source={require('../../assets/topicloop.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.welcome}>
          Bem-vindo ao TopicLoop 🔥
        </Text>

        <Text style={styles.subTitle}>
          Converse com pessoas do mundo todo
        </Text>

      </View>

      {/* BOTÕES */}
      <View style={styles.buttons}>

        <Button
          title="Começar"
          onPress={handleStartChat}
          style={styles.button}
        />

        <Button
          title="Sobre"
          onPress={handleAbout}
          variant="outline"
        />

      </View>

    </View>
  );
}