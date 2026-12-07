export interface FacilityItem {
  id: string;
  name: string;
  category: 'Ibadah' | 'Pemerintahan' | 'Akses Wilayah' | 'Keamanan';
  description: string;
  location: string;
  images: string[];
}

export const facilitiesData: FacilityItem[] = [
  {
    id: 'masjid',
    name: 'Masjid Al-Ikhlas Plumbungan',
    category: 'Ibadah',
    description:
      'Masjid utama di Padukuhan Plumbungan yang menjadi pusat kegiatan ibadah sholat berjamaah, pengajian rutin warga, peringatan hari besar Islam, serta kegiatan keagamaan masyarakat.',
    location: 'Padukuhan Plumbungan, RW 04, Kalurahan Putat, Patuk',
    images: [
      '/images/fasilitas/masjid-1.jpg',
      '/images/fasilitas/masjid-2.jpg',
      '/images/fasilitas/masjid-3.jpg',
    ],
  },
  {
    id: 'balai-padukuhan',
    name: 'Balai Padukuhan Plumbungan',
    category: 'Pemerintahan',
    description:
      'Pendopo dan Balai Padukuhan Plumbungan yang berfungsi sebagai pusat koordinasi pemerintahan padukuhan, musyawarah warga, kegiatan PKK, posyandu, serta pertemuan lembaga kemasyarakatan.',
    location: 'Padukuhan Plumbungan, RW 04, Kalurahan Putat, Patuk',
    images: [
      '/images/fasilitas/balai-1.jpg',
      '/images/fasilitas/balai-2.jpg',
    ],
  },
  {
    id: 'gapura',
    name: 'Gapura Desa Wisata Plumbungan',
    category: 'Akses Wilayah',
    description:
      'Gapura selamat datang sekaligus penanda batas pintu masuk kawasan Padukuhan dan Desa Wisata Plumbungan yang menyambut warga maupun pengunjung kawasan Kampung Emas.',
    location: 'Akses Utama Padukuhan Plumbungan, Putat, Patuk',
    images: [
      '/images/fasilitas/gapura-1.jpg',
      '/images/fasilitas/gapura-2.jpg',
    ],
  },
  {
    id: 'gardu-ronda',
    name: 'Pos Jaga Warga / Gardu Ronda',
    category: 'Keamanan',
    description:
      'Pos keamanan lingkungan (Pos Kamling / Gardu Ronda) yang tersebar di wilayah RT Padukuhan Plumbungan dan aktif dimanfaatkan warga untuk kegiatan ronda malam menjaga ketertiban lingkungan.',
    location: 'Wilayah RT 14–17, RW 04, Padukuhan Plumbungan',
    images: [
      '/images/fasilitas/gardu-1.jpg',
      '/images/fasilitas/gardu-2.jpg',
      '/images/fasilitas/gardu-3.jpg',
      '/images/fasilitas/gardu-4.jpg',
    ],
  },
];

export const facilityCategories = [
  'Semua',
  'Ibadah',
  'Pemerintahan',
  'Akses Wilayah',
  'Keamanan',
];
