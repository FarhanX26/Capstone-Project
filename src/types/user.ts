// src/types/user.ts

export interface User {
  id: string;
  name: string;
  email: string;
  token: string; // Token sangat penting untuk autentikasi
}