// App.js (File root proyek Anda)
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AuthProvider } from './src/store/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';

const App = () => {
  return (
    // 1. Bungkus dengan AuthProvider
    <AuthProvider>
      {/* 2. Bungkus dengan NavigationContainer */}
      <NavigationContainer>
        {/* 3. Tampilkan AppNavigator */}
        <AppNavigator />
      </NavigationContainer>
    </AuthProvider>
  );
};

export default App;