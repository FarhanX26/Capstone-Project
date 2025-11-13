import React, { createContext, useState, useContext } from 'react';

// 1. Definisikan bentuk data target kita
export interface Target {
  id: string;
  nama: string;
  total: number;
  terkumpul: number;
}

// 2. Definisikan apa yang akan disediakan oleh Context
interface TargetContextType {
  targets: Target[];
  addTarget: (nama: string, total: number) => void;
  addSaving: (id: string, jumlah: number) => void;
}

// 3. Buat Context
const TargetContext = createContext<TargetContextType | null>(null);

// 4. Buat Provider (pembungkus)
export function TargetProvider({ children }: { children: React.ReactNode }) {
  // 5. Gunakan useState untuk menyimpan data
  const [targets, setTargets] = useState<Target[]>([
    // Data awal sebagai contoh
    { id: '1', nama: 'Beli Laptop Baru', total: 10000000, terkumpul: 2500000 },
    { id: '2', nama: 'Liburan ke Bali', total: 5000000, terkumpul: 1000000 },
  ]);

  // Fungsi untuk menambah target baru
  const addTarget = (nama: string, total: number) => {
    const newTarget: Target = {
      id: Date.now().toString(), // ID unik sederhana
      nama: nama,
      total: total,
      terkumpul: 0,
    };
    setTargets([...targets, newTarget]);
  };

  // Fungsi untuk menambah tabungan ke target
  const addSaving = (id: string, jumlah: number) => {
    setTargets((prevTargets) =>
      prevTargets.map((target) =>
        target.id === id
          ? { ...target, terkumpul: target.terkumpul + jumlah }
          : target
      )
    );
  };

  return (
    <TargetContext.Provider value={{ targets, addTarget, addSaving }}>
      {children}
    </TargetContext.Provider>
  );
}

// 5. Buat Hook kustom untuk mempermudah penggunaan
export function useTarget() {
  const context = useContext(TargetContext);
  if (!context) {
    throw new Error('useTarget harus dipakai di dalam TargetProvider');
  }
  return context;
}