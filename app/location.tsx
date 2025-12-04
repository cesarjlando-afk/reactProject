import React, { useEffect, useState, useRef } from "react";
import { View, Text, StyleSheet, ActivityIndicator, Alert, TouchableOpacity } from "react-native";
import { useLocalSearchParams } from "expo-router";
import * as Location from "expo-location";
import MapView, { Marker } from "react-native-maps";
import { supabase } from "../supabase"; // importa o cliente configurado

type Params = {
  device?: string;
};

type Coords = { lat: number; lon: number };

export default function LocationScreen() {
  const { device } = useLocalSearchParams<Params>();
  const [coords, setCoords] = useState<Coords | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const mapRef = useRef<MapView | null>(null);

  // 🔹 Função para enviar localização para o Supabase
  async function salvarLocalizacaoNoServidor(nova: Coords) {
    try {
      const deviceId = device || "unknown-device";

      const { error } = await supabase
        .from("localizacoes")
        .upsert(
          [
            {
              device: deviceId,
              lat: nova.lat,
              lon: nova.lon,
              updatedAt: new Date().toISOString(),
            },
          ],
          { onConflict: "device" }
        );

      if (error) {
        console.log("Erro ao salvar localização:", error);
      } else {
        console.log("Localização salva com sucesso!");
      }
    } catch (error) {
      console.log("Erro inesperado:", error);
    }
  }

  // 🔹 Listener em tempo real para atualizações da tabela
  useEffect(() => {
    const channel = supabase
      .channel("localizacoes-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "localizacoes" },
        (payload) => {
          console.log("Atualização recebida:", payload);

          if (payload.new.device === device) {
            setCoords({
              lat: payload.new.lat,
              lon: payload.new.lon,
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [device]);

  // 🔹 Captura de localização do próprio aparelho
  useEffect(() => {
    let subscriber: Location.LocationSubscription | null = null;

    async function startWatching() {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert(
            "Permissão negada",
            "Ative a permissão de localização para usar o rastreamento."
          );
          setLoading(false);
          return;
        }

        subscriber = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            distanceInterval: 5,
            timeInterval: 5000,
          },
          async (position) => {
            const nova: Coords = {
              lat: position.coords.latitude,
              lon: position.coords.longitude,
            };
            setCoords(nova);
            setLoading(false);

            await salvarLocalizacaoNoServidor(nova);
          }
        );
      } catch (err) {
        Alert.alert("Erro", "Não foi possível acompanhar a localização.");
        setLoading(false);
      }
    }

    startWatching();

    return () => {
      if (subscriber) subscriber.remove();
    };
  }, [device]);

  function recentrarMapa() {
    if (!coords || !mapRef.current) return;
    setUpdating(true);

    mapRef.current.animateToRegion(
      {
        latitude: coords.lat,
        longitude: coords.lon,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      },
      800
    );

    setTimeout(() => setUpdating(false), 800);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Localização do Dispositivo</Text>

      <Text style={styles.subtitle}>Aparelho selecionado:</Text>
      <Text style={styles.deviceName}>{device || "Nenhum aparelho informado"}</Text>

      <View style={styles.mapContainer}>
        {loading && <ActivityIndicator size="large" color="#50C878" />}

        {!loading && coords && (
          <>
            <MapView
              ref={mapRef}
              style={styles.map}
              region={{
                latitude: coords.lat,
                longitude: coords.lon,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
              }}
            >
              <Marker
                coordinate={{ latitude: coords.lat, longitude: coords.lon }}
                title={device || "Dispositivo"}
                description="Posição atual"
              />
            </MapView>

            <View style={styles.fabContainer}>
              <TouchableOpacity
                style={styles.fab}
                onPress={recentrarMapa}
                disabled={updating}
              >
                <Text style={styles.fabText}>{updating ? "..." : "📡"}</Text>
              </TouchableOpacity>
            </View>
          </>
        )}

        {!loading && !coords && (
          <Text style={styles.infoText}>
            Não foi possível obter a localização. Verifique GPS e permissões.
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#89CFF0",
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 22,
    marginTop: 40,
    marginBottom: 20,
    fontWeight: "bold",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#333",
  },
  deviceName: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#50C878",
  },
  mapContainer: {
    flex: 1,
    width: "100%",
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#fff",
    marginTop: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  map: {
    width: "100%",
    height: "100%",
  },
  infoText: {
    fontSize: 14,
    color: "#333",
    padding: 16,
  },
  fabContainer: {
    position: "absolute",
    bottom: 16,
    right: 16,
  },
  fab: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#217150",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
  },
  fabText: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "bold",
  },
});