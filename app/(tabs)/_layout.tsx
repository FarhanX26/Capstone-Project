// app/(tabs)/_layout.tsx

import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons'; // Pastikan @expo/vector-icons terinstal

// Helper untuk ikon
function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>['name'];
  color: string;
}) {
  return <FontAwesome size={28} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: 'blue', // Warna tab aktif
      }}>
      
      {/* 1. Tab Celengan */}
      <Tabs.Screen
        name="celengan" // Merujuk ke folder app/(tabs)/celengan
        options={{
          title: 'Celengan',
          headerShown: false, // Header diatur oleh Stack internalnya
          tabBarIcon: ({ color }) => <TabBarIcon name="bank" color={color} />,
        }}
      />

      {/* 2. Tab Beranda */}
      <Tabs.Screen
        name="index" // Merujuk ke app/(tabs)/index.tsx
        options={{
          title: 'Beranda',
          headerShown: true, // Tampilkan header
          tabBarIcon: ({ color }) => <TabBarIcon name="home" color={color} />,
          // Tombol logout di header SUDAH DIHAPUS dari sini
        }}
      />
      
      {/* 3. Tab Profil */}
      <Tabs.Screen
        name="profil" // Merujuk ke app/(tabs)/profil.tsx (file baru)
        options={{
          title: 'Profil',
          headerShown: false, // Sembunyikan header
          tabBarIcon: ({ color }) => <TabBarIcon name="user" color={color} />,
        }}
      />

      {/* Rute 'explore' dan 'modal' disembunyikan dari tab bar */}
      <Tabs.Screen
          name="explore"
          options={{ href: null }} // Sembunyikan dari tab bar
      />

    </Tabs>
  );
}