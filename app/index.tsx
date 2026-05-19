import { useRouter } from "expo-router";
import { Button } from "../components/Button";
import { View, Text, Image } from "react-native";
import { welcomeStyles as styles } from "../styles/screens/welcomeStyles";

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <View style={styles.content}>

        <Image
          source={require("../assets/topicloop.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>
          Bem vindo ao TopicLoop
        </Text>

        <Text style={styles.subtitle}>
          Conecte-se com pessoas do mundo todo
        </Text>

        <Text style={styles.description}>
          Converse sobre seus interesses, faça amizades e participe de comunidades.
        </Text>

      </View>

      <View style={styles.buttons}>

        <View style={styles.button}>
          <Button
            title="Começar"
            onPress={() => router.push("/auth/login")}
          />
        </View>

        <Text style={styles.description}>
          Não possui conta ainda?
        </Text>

        <View style={styles.button}>
          <Button
            title="Registrar"
            onPress={() => router.push("/auth/register")}
          />
        </View>

      </View>

    </View>
  );
}