// app/(tabs)/celengan/_layout.tsx

import { Stack } from 'expo-router';

export default function CelenganLayout() {
  return (
    <Stack>
      <Stack.Screen 
        name="index" // Merujuk ke celengan/index.tsx
        options={{ title: 'Celengan Saya' }} 
      />
      <Stack.Screen 
        name="add" // Merujuk ke celengan/add.tsx
        options={{ 
          title: 'Tambah Celengan Baru', 
          presentation: 'modal'
        }} 
      />
      <Stack.Screen 
        name="[id]" // Merujuk ke celengan/[id].tsx
        options={{ title: 'Detail Celengan' }} 
      />
    </Stack>
  );
}