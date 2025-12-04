import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function DevicesScreen() {
  const router = useRouter();

  function rastrear(device: string) {
    // Envia o nome do dispositivo como parâmetro para location
    router.push({ pathname: '/location', params: { device } });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Aparelhos Disponíveis</Text>

      <View style={styles.buttonContainer}>
        <Button title="Redmi 11s" color="#50C878" onPress={() => rastrear('Redmi 11s')} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Motorola G9" color="#50C878" onPress={() => rastrear('Motorola G9')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#89CFF0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  buttonContainer: {
    marginBottom: 16,
    width: 200,
  },
});
