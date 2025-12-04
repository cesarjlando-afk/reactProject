import React, { useEffect, useState } from "react";
import { View, Text, Button, StyleSheet, ScrollView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";

type Device = {
  device: string;
  lat: number;
  lon: number;
  updatedAt: string;
};

export default function DevicesScreen() {
  const router = useRouter();
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Buscar os aparelhos no servidor
  async function buscarDevices() {
    try {
      const res = await fetch("https://SEU-SERVIDOR.com/localizacao");
      const data = await res.json();

      // Se o servidor retornar um único dispositivo, converte para array
      const lista = Array.isArray(data) ? data : [data];
      setDevices(lista);
    } catch (err) {
      console.log("Erro ao buscar devices:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    buscarDevices();

    // Atualiza a cada 5s
    const interval = setInterval(buscarDevices, 5000);
    return () => clearInterval(interval);
  }, []);

  function rastrear(device: string) {
    router.push({ pathname: "/location", params: { device } });
  }

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#50C878" />
        <Text>Carregando dispositivos...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Aparelhos Disponíveis</Text>

      {devices.length === 0 && <Text>Nenhum dispositivo online.</Text>}

      {devices.map((d, index) => (
        <View key={index} style={styles.buttonContainer}>
          <Button
            title={d.device}
            color="#50C878"
            onPress={() => rastrear(d.device)}
          />
          <Text style={styles.infoText}>
            Última atualização: {new Date(d.updatedAt).toLocaleTimeString()}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginBottom: 24,
    fontWeight: "bold",
    color: "#333",
  },
  buttonContainer: {
    marginBottom: 16,
    width: 250,
    alignItems: "center",
  },
  infoText: {
    marginTop: 4,
    fontSize: 12,
    color: "#333",
  },
});
