// app/(tabs)/index.tsx

import { View, Text, StyleSheet } from 'react-native';
import { useAuth } from '../../src/context/AuthContext';

export default function HomeScreen() {
  const { user } = useAuth(); // Ambil data user yang sudah login

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Selamat Datang,</Text>
      <Text style={styles.name}>{user?.name || 'Pengguna'}</Text>
      <Text style={styles.email}>{user?.email}</Text>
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
    fontSize: 28,
    fontWeight: '300',
    color: '#555',
  },
  name: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  email: {
    fontSize: 18,
    color: '#888',
    marginBottom: 32,
  },
});