// =============================================
// DATA PETA WILAYAH PADUKUHAN PLUMBUNGAN
// Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul
// Pusat Padukuhan / Kampung Emas Plumbungan: 7°52'08.6"S 110°32'34.7"E (-7.869056, 110.542972)
// Catatan: Titik fasilitas & batas RT di bawah adalah perkiraan relatif dari pusat Plumbungan;
// sesuaikan dengan titik GPS masing-masing bangunan di lapangan bila diperlukan.
// =============================================

import { MapMarker } from '@/types';

// Koordinat pusat Padukuhan Plumbungan / Kampung Emas (Putat, Patuk, Gunungkidul)
export const mapCenter = { lat: -7.869056, lng: 110.542972 };

export const MARKER_HEX: Record<string, string> = {
  balai: '#3B82F6',
  masjid: '#16A34A',
  posyandu: '#DC2626',
  sekolah: '#F59E0B',
  keamanan: '#7C3AED',
  umkm: '#059669',
  rt: '#166534',
};

export interface RTZone {
  id: string;
  label: string;
  color: string;
  fillColor: string;
  bounds: [number, number][];
  labelPos: [number, number];
}

// Batas area perkiraan RT 14 - RT 17 di RW 04 Padukuhan Plumbungan
export const rtZones: RTZone[] = [
  {
    id: 'rt-14',
    label: 'RT 14',
    color: '#3B82F6',
    fillColor: '#93C5FD',
    bounds: [
      [-7.8670, 110.5401],
      [-7.8670, 110.5426],
      [-7.8689, 110.5426],
      [-7.8689, 110.5401],
    ],
    labelPos: [-7.8672, 110.5403],
  },
  {
    id: 'rt-15',
    label: 'RT 15',
    color: '#16A34A',
    fillColor: '#86EFAC',
    bounds: [
      [-7.8669, 110.5430],
      [-7.8669, 110.5457],
      [-7.8688, 110.5457],
      [-7.8688, 110.5430],
    ],
    labelPos: [-7.8671, 110.5432],
  },
  {
    id: 'rt-16',
    label: 'RT 16',
    color: '#D97706',
    fillColor: '#FDE68A',
    bounds: [
      [-7.8694, 110.5400],
      [-7.8694, 110.5427],
      [-7.8713, 110.5427],
      [-7.8713, 110.5400],
    ],
    labelPos: [-7.8696, 110.5402],
  },
  {
    id: 'rt-17',
    label: 'RT 17',
    color: '#7C3AED',
    fillColor: '#DDD6FE',
    bounds: [
      [-7.8693, 110.5432],
      [-7.8693, 110.5458],
      [-7.8713, 110.5458],
      [-7.8713, 110.5432],
    ],
    labelPos: [-7.8695, 110.5434],
  },
];

// Fasilitas umum & lokasi penting Padukuhan Plumbungan
export const mapMarkers: MapMarker[] = [
  {
    id: 'balai',
    name: 'Balai Padukuhan Plumbungan',
    type: 'balai',
    letter: 'B',
    lat: -7.8680,
    lng: 110.5415,
    description: 'Pusat pemerintahan dan kegiatan warga RW 04',
    image: '/images/fasilitas/balai-1.jpg',
    href: '/profil',
  },
  {
    id: 'masjid-plumbungan',
    name: 'Masjid Al-Ikhlas Plumbungan',
    type: 'masjid',
    letter: 'M',
    lat: -7.8677,
    lng: 110.5443,
    description: 'Masjid utama warga Plumbungan',
    image: '/images/fasilitas/masjid-1.jpg',
    href: '/profil',
  },
  {
    id: 'posyandu',
    name: 'Posyandu Plumbungan Sehat',
    type: 'posyandu',
    letter: 'P',
    lat: -7.8703,
    lng: 110.5414,
    description: 'Pos pelayanan terpadu balita dan lansia',
    href: '/fasilitas',
  },
  {
    id: 'sekolah',
    name: 'Sekolah Plumbungan',
    type: 'sekolah',
    letter: 'S',
    lat: -7.8702,
    lng: 110.5443,
    description: 'Pendidikan anak usia dini dan dasar',
    href: '/profil',
  },
  {
    id: 'gardu-ronda-1',
    name: 'Gardu Ronda RT 14',
    type: 'keamanan',
    letter: 'G',
    lat: -7.8687,
    lng: 110.5422,
    description: 'Pos keamanan RT 14',
    image: '/images/fasilitas/gardu-1.jpg',
    href: '/profil',
  },
  {
    id: 'gardu-ronda-2',
    name: 'Gardu Ronda RT 15',
    type: 'keamanan',
    letter: 'G',
    lat: -7.8685,
    lng: 110.5451,
    description: 'Pos keamanan RT 15',
    image: '/images/fasilitas/gardu-2.jpg',
    href: '/profil',
  },
  {
    id: 'kampung-emas',
    name: 'Kawasan UMKM Kampung Emas',
    type: 'umkm',
    letter: 'U',
    lat: -7.869056,
    lng: 110.542972,
    description: 'Sentra kuliner, kerajinan, dan wisata desa Plumbungan',
    image: '/images/umkm/piwah-1.jpg',
    href: '/potensi/umkm',
  },
];
