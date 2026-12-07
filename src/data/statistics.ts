// =============================================
// DATA STATISTIK PENDUDUK PADUKUHAN PLUMBUNGAN
// Sumber utama: Data Monografi Padukuhan Plumbungan Th. 2026
// =============================================

import { StatisticsData } from '@/types';

export const statisticsData: StatisticsData = {
  // Data Resmi Monografi 2026
  population: {
    male: 204,
    female: 191, // 395 total - 204 laki-laki
    total: 395,
  },
  households: 116, // 116 KK
  rt: 4, // RT 14, 15, 16, 17
  rw: 1, // RW 04

  // Catatan: Rincian kelompok usia, pendidikan, dan pekerjaan di bawah ini
  // merupakan data ilustrasi proporsional dari total 395 jiwa (monografi tidak merinci per kategori)
  ageGroups: [
    { label: '0-5 tahun', value: 28 },
    { label: '6-11 tahun', value: 36 },
    { label: '12-17 tahun', value: 41 },
    { label: '18-25 tahun', value: 52 },
    { label: '26-35 tahun', value: 62 },
    { label: '36-45 tahun', value: 65 },
    { label: '46-55 tahun', value: 51 },
    { label: '56-65 tahun', value: 37 },
    { label: '>65 tahun', value: 23 },
  ],

  education: [
    { label: 'Belum/Tidak Sekolah', value: 18 },
    { label: 'SD/Sederajat', value: 92 },
    { label: 'SMP/Sederajat', value: 96 },
    { label: 'SMA/Sederajat', value: 124 },
    { label: 'D1-D3', value: 24 },
    { label: 'S1', value: 35 },
    { label: 'S2/S3', value: 6 },
  ],

  occupation: [
    { label: 'Petani', value: 112 },
    { label: 'Wiraswasta / UMKM', value: 54 },
    { label: 'Karyawan Swasta', value: 68 },
    { label: 'Buruh', value: 42 },
    { label: 'Pelajar/Mahasiswa', value: 69 },
    { label: 'Mengurus Rumah Tangga', value: 34 },
    { label: 'PNS/TNI/Polri', value: 10 },
    { label: 'Pensiunan/Lainnya', value: 6 },
  ],
};

// Data Trantib & Kelembagaan Resmi Monografi 2026
export const monografiExtraStats = {
  linmasCount: 5,
  garduRondaCount: 3,
  kejadianKriminal: 0,
  kejadianBencana: 0,
  kelembagaan: [
    { name: 'LPMP', pengurus: 3, anggota: 'Seluruh warga Plumbungan', kegiatan: 3 },
    { name: 'TP PKK', pengurus: 5, anggota: '55 orang', kegiatan: 2 },
    { name: 'Karang Taruna Bhakti Muda', pengurus: 12, anggota: '50 orang', kegiatan: 5 },
    { name: 'Kelompok Tani Ngudi Subur', pengurus: 10, anggota: 'Petani Plumbungan', kegiatan: 4 },
  ],
};
