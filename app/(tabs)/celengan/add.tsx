// app/(tabs)/celengan/add.tsx

import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from 'react-native';

export default function AddCelenganScreen() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Form Tambah Celengan</Text>
      <Text>
        (Form inputs akan ada di sini...)
      </Text>
      
      {/* Tombol untuk menutup modal */}
      <Button title="Tutup" onPress={() => router.back()} />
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
});