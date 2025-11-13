// app/(tabs)/profil.tsx

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';
import { Ionicons } from '@expo/vector-icons'; // Pastikan @expo/vector-icons terinstal

export default function ProfilScreen() {
  const { user, logout } = useAuth(); // Ambil data user dan fungsi logout

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil Saya</Text>
      
      {/* Tampilkan Info User */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Nama:</Text>
        <Text style={styles.value}>{user?.name || '-'}</Text>
        
        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{user?.email || '-'}</Text>
      </View>
      
      {/* Tombol Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={logout}>
        <Ionicons name="log-out-outline" size={22} color="#fff" />
        <Text style={styles.logoutButtonText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 24,
    marginTop: 40, // Beri jarak dari atas
  },
  infoBox: {
    marginBottom: 32,
    padding: 20,
    backgroundColor: '#f4f4f4',
    borderRadius: 12,
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF3B30', // Warna merah
    paddingVertical: 16,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});