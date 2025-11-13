// app/(tabs)/modal.tsx

import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Button,
  Alert,
} from 'react-native';
import { useTarget } from '../../src/context/TargetContext'; // Import hook data kita

export default function ModalScreen() {
  const [nama, setNama] = useState('');
  const [total, setTotal] = useState('');
  const { addTarget } = useTarget();
  const router = useRouter();

  const handleSimpan = () => {
    const totalAngka = parseFloat(total);
    if (!nama || !total || isNaN(totalAngka) || totalAngka <= 0) {
      Alert.alert('Input Tidak Valid', 'Nama dan Total Target harus diisi dengan benar.');
      return;
    }

    // Panggil fungsi dari context
    addTarget(nama, totalAngka);

    // Tutup modal
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tambah Target Baru</Text>

      <Text style={styles.label}>Nama Target:</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: Beli Laptop"
        value={nama}
        onChangeText={setNama}
      />

      <Text style={styles.label}>Total Target (Rp):</Text>
      <TextInput
        style={styles.input}
        placeholder="Contoh: 10000000"
        value={total}
        onChangeText={setTotal}
        keyboardType="numeric"
      />

      <Button title="Simpan Target" onPress={handleSimpan} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    fontSize: 16,
  },
});