import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";

export default function StartScreen() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 32, marginBottom: 20 }}>Tela Inicial</Text>

      <Button title="Iniciar Jogo" onPress={() => router.push("/")} />
    </View>
  );
}
