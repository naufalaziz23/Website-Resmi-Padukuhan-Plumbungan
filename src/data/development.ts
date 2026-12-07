// =============================================
// DATA TRANSPARANSI PEMBANGUNAN
// ⚠️ Semua data adalah CONTOH/DUMMY
// Ganti dengan data pembangunan asli padukuhan
// =============================================

import { DevelopmentProject } from '@/types';

export const developmentData: DevelopmentProject[] = [
  {
    id: '1',
    title: 'Perbaikan Jalan Lingkungan RT 05-07',
    description: 'Pengaspalan dan peningkatan kualitas jalan lingkungan sepanjang 350 meter di RT 05 hingga RT 07.',
    budget: 45000000,
    source: 'Dana Desa',
    year: 2025,
    status: 'selesai',
    progress: 100,
    location: 'RT 05, RT 06, RT 07',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=80',
  },
  {
    id: '2',
    title: 'Pembangunan Pos Ronda RT 02',
    description: 'Pembangunan pos ronda baru yang dilengkapi dengan fasilitas pendukung keamanan lingkungan.',
    budget: 15000000,
    source: 'Swadaya Masyarakat',
    year: 2025,
    status: 'selesai',
    progress: 100,
    location: 'RT 02',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    id: '3',
    title: 'Pengadaan Lampu Penerangan Jalan',
    description: 'Pemasangan 12 unit lampu LED penerangan jalan di titik-titik gelap wilayah padukuhan.',
    budget: 28000000,
    source: 'APBDes',
    year: 2025,
    status: 'dalam-proses',
    progress: 65,
    location: 'Seluruh Wilayah Padukuhan',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
  },
  {
    id: '4',
    title: 'Renovasi Balai Padukuhan',
    description: 'Renovasi dan peningkatan fasilitas Balai Padukuhan Plumbungan untuk mendukung kegiatan warga.',
    budget: 85000000,
    source: 'Dana Desa & APBDes',
    year: 2026,
    status: 'perencanaan',
    progress: 15,
    location: 'Balai Padukuhan',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    id: '5',
    title: 'Pembangunan Drainase RT 03',
    description: 'Pembangunan saluran drainase untuk mencegah genangan air di RT 03 pada musim hujan.',
    budget: 32000000,
    source: 'Dana Desa',
    year: 2025,
    status: 'selesai',
    progress: 100,
    location: 'RT 03',
  },
];

// [GANTI] Ringkasan anggaran
export const budgetSummary = {
  year: 2025,
  totalBudget: 320000000, // [GANTI] Total anggaran asli
  totalRealized: 215000000, // [GANTI] Realisasi anggaran asli
  categories: [
    { name: 'Infrastruktur', budget: 150000000, realized: 120000000 },
    { name: 'Pemberdayaan Masyarakat', budget: 65000000, realized: 52000000 },
    { name: 'Kesehatan', budget: 45000000, realized: 23000000 },
    { name: 'Pendidikan', budget: 30000000, realized: 15000000 },
    { name: 'Administrasi', budget: 30000000, realized: 5000000 },
  ],
};
