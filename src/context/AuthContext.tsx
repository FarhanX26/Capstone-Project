// src/context/AuthContext.tsx

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types/user';
import { authApi } from '../api/authApi';
// import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Fungsi untuk cek token di AsyncStorage saat app dibuka
    const loadUserFromStorage = async () => {
      try {
        // const token = await AsyncStorage.getItem('token');
        // if (token) {
        //   // Validasi token ke server...
        //   // const userData = await api.getProfile(token);
        //   // setUser(userData);
        // }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadUserFromStorage();
  }, []);

  // Fungsi untuk login
  const login = async (email: string, password: string) => {
    try {
      const userData = await authApi.login(email, password);
      setUser(userData);
      // await AsyncStorage.setItem('token', userData.token);
    } catch (error) {
      throw error;
    }
  };

  // Fungsi untuk register
  const register = async (name: string, email: string, password: string) => {
    try {
      const userData = await authApi.register(name, email, password);
      setUser(userData); // Langsung login setelah daftar
      // await AsyncStorage.setItem('token', userData.token);
    } catch (error) {
      throw error;
    }
  };

  // Fungsi simulasi Google Login
  const loginWithGoogle = (): Promise<void> => {
    return new Promise((resolve) => {
      console.log("Mensimulasikan Google Login...");
      setIsLoading(true);
      
      setTimeout(() => {
        const googleUser: User = {
          id: 'google-123',
          name: 'Google User',
          email: 'google.user@gmail.com',
          token: 'fake-google-token',
        };
        setUser(googleUser);
        setIsLoading(false);
        console.log("Simulasi Google Login Berhasil", googleUser);
        resolve();
      }, 1500);
    });
  };

  // Fungsi untuk logout
  const logout = () => {
    setUser(null);
    // await AsyncStorage.removeItem('token');
  };

  const value = {
    user,
    isLoading,
    login,
    register,
    loginWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}