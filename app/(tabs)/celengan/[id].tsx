// app/(tabs)/celengan/[id].tsx

import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function CelenganDetailScreen() {
  // Ambil parameter 'id' dari URL
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detail Celengan</Text>
      <Text style={styles.idText}>ID: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  idText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#555',
  },
});