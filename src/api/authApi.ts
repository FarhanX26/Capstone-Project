// src/api/authApi.ts

import { User } from '../types/user';

// Simulasi database user
const mockUsers: User[] = [
  {
    id: '1',
    name: 'User Test',
    email: 'user@gmail.com',
    token: 'fake-jwt-token-12345',
  },
];

export const authApi = {
  // --- FUNGSI LOGIN ---
  login: (email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      console.log(`Mencoba login dengan ${email}...`);
      
      setTimeout(() => {
        const foundUser = mockUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        // (Simulasi password check)
        if (foundUser && password === 'password') {
          console.log("Login berhasil", foundUser);
          resolve(foundUser);
        } else {
          console.log("Login gagal: Email atau password salah");
          reject(new Error('Email atau password salah'));
        }
      }, 1000);
    });
  },

  // --- FUNGSI REGISTER ---
  register: (name: string, email: string, password: string): Promise<User> => {
    return new Promise((resolve, reject) => {
      console.log(`Mencoba mendaftar dengan ${email}...`);

      setTimeout(() => {
        const userExists = mockUsers.find(
          (u) => u.email.toLowerCase() === email.toLowerCase()
        );

        if (userExists) {
          console.log("Daftar gagal: Email sudah terpakai");
          reject(new Error('Email sudah terpakai'));
        } else {
          // Buat user baru
          const newUser: User = {
            id: String(Math.floor(Math.random() * 10000)),
            name: name,
            email: email,
            token: `fake-jwt-token-${String(Math.floor(Math.random() * 10000))}`,
          };
          
          mockUsers.push(newUser); // Tambahkan ke 'database'
          console.log("Daftar berhasil", newUser);
          resolve(newUser);
        }
      }, 1000);
    });
  },
};