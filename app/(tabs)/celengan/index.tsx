// app/(tabs)/celengan/index.tsx

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons'; // Pastikan @expo/vector-icons terinstal

export default function CelenganIndexScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Daftar Celengan Anda</Text>

      {/* Link ke Halaman Add (Ini sudah benar, tidak ada masalah) */}
      <Link href="/(tabs)/celengan/add" asChild>
        <TouchableOpacity style={styles.button}>
          <FontAwesome name="plus" size={16} color="#fff" />
          <Text style={styles.buttonText}> Tambah Celengan</Text>
        </TouchableOpacity>
      </Link>

      {/* Link ke Halaman Detail (Contoh) */}
      <Link href="/(tabs)/celengan/123" asChild>
        {/* V V V PERBAIKAN DI SINI V V V
          Kita ubah dari array [styles.button, styles.buttonOutline]
          menjadi satu objek { ...styles.button, ...styles.buttonOutline }
        */}
        <TouchableOpacity 
          style={{ ...styles.button, ...styles.buttonOutline }} // <-- DIUBAH
        >
          <Text style={styles.buttonOutlineText}>Lihat Detail Celengan (ID: 123)</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

// Bagian styles tidak perlu diubah
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  buttonOutline: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  buttonOutlineText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});