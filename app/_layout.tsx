// app/_layout.tsx

import { AuthProvider, useAuth } from '../src/context/AuthContext';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

// Komponen internal untuk menangani logika navigasi
function RootLayoutNav() {
  const { user, isLoading } = useAuth(); // Ambil status dari "Penyatu"
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    // 1. Tunggu loading selesai
    if (isLoading) {
      return; 
    }

    const inAppGroup = segments[0] === '(tabs)';

    // 2. Logika "Polisi"
    if (!user && inAppGroup) {
      // Jika TIDAK login TAPI ada di dalam aplikasi -> lempar ke login
      router.replace('/login');
    } else if (user && !inAppGroup) {
      // Jika SUDAH login TAPI ada di halaman auth (login/register)
      // -> lempar ke halaman utama (tabs)
      router.replace('/(tabs)');
    }
    
  }, [user, isLoading, segments]);

  // Tampilkan loading jika status login belum jelas
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Tampilkan navigator setelah loading selesai
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

// Komponen default
export default function RootLayout() {
  return (
    // Membungkus seluruh aplikasi dengan "Penyatu" (AuthProvider)
    <AuthProvider>
      <RootLayoutNav />
    </AuthProvider>
  );
}