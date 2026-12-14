// =============================================
// DATA PEMERINTAHAN & LEMBAGA PADUKUHAN PLUMBUNGAN
// Sumber: Data Monografi Padukuhan Plumbungan Th. 2026 & Dokumentasi Perangkat
// =============================================

import { GovernmentOfficer } from '@/types';

export const governmentOfficers = {
  dukuh: {
    name: 'Sulistyo',
    position: 'Dukuh Plumbungan',
    photo: '/images/perangkat/sulistyo-dukuh.jpg',
    phone: '+62 819-9500-3030',
    period: 'Aktif 2026',
  },

  rw: [
    {
      id: 'rw04',
      name: 'Suraji',
      position: 'Ketua RW 04',
      rw: '04',
      photo: '/images/perangkat/suraji-rw04.jpg',
    },
  ] as GovernmentOfficer[],

  rt: [
    {
      id: 'rt14',
      name: 'Sartono',
      position: 'Ketua RT 14',
      rt: '14',
      rw: '04',
      photo: '/images/perangkat/sartono-rt14.jpg',
    },
    {
      id: 'rt15',
      name: 'Sugiyanto',
      position: 'Ketua RT 15',
      rt: '15',
      rw: '04',
      photo: '/images/perangkat/sugiyanto-rt15.jpg',
    },
    {
      id: 'rt16',
      name: 'Sudarwanto',
      position: 'Ketua RT 16',
      rt: '16',
      rw: '04',
      photo: '/images/perangkat/sudarwanto-rt16.jpg',
    },
    {
      id: 'rt17',
      name: 'Riyanto',
      position: 'Ketua RT 17',
      rt: '17',
      rw: '04',
      photo: '/images/perangkat/riyanto-rt17.jpg',
    },
  ] as GovernmentOfficer[],

  pkk: {
    ketua: {
      name: 'Mardiana',
      position: 'Ketua TP PKK',
      photo: '/images/perangkat/pkk-mardiana.jpg',
    },
    pengurusCount: 5,
    anggotaCount: 55,
    kegiatanCount: 2,
    kader: [
      'Irawati',
      'Wahyu Kristanti',
      'Wahyu S.',
      'Yuliana Pratiwi',
      'Lina Budiatun',
      'Tutik Usanah',
    ],
  },

  karangTaruna: {
    name: 'Karang Taruna Bhakti Muda',
    ketua: {
      name: 'Syah Reza Fahlevi',
      position: 'Ketua Karang Taruna',
      photo: '/images/perangkat/karang-taruna-reza.jpg',
    },
    pengurusCount: 12,
    anggotaCount: 50,
    kegiatanCount: 5,
    description:
      'Organisasi kepemudaan Padukuhan Plumbungan yang aktif menggerakkan kegiatan sosial, olahraga, kesenian, dan pemberdayaan generasi muda.',
  },

  kelompokTani: {
    name: 'Kelompok Tani Ngudi Subur',
    ketua: {
      name: 'Karyanto',
      position: 'Ketua Kelompok Tani',
      photo: '/images/perangkat/kelompok-tani-karyanto.jpg',
    },
    pengurusCount: 10,
    description:
      'Kelompok tani yang mewadahi petani Padukuhan Plumbungan dalam pengelolaan lahan pertanian dan peningkatan hasil bumi.',
  },

  lpmp: {
    name: 'LPMP Padukuhan Plumbungan',
    ketua: {
      name: 'Suyatno',
      position: 'Ketua LPMP',
      photo: '/images/perangkat/lpmp-suyatno.jpg',
    },
    pengurusCount: 3,
    anggota: 'Seluruh warga Plumbungan',
    kegiatanCount: 3,
    description:
      'Lembaga Pemberdayaan Masyarakat Padukuhan yang mendorong partisipasi warga dalam perencanaan dan pelaksanaan pembangunan.',
  },

  pokdarwis: {
    name: 'Pokdarwis Plumbungan',
    ketua: {
      name: 'Sutarto',
      position: 'Ketua Pokdarwis',
      photo: '/images/perangkat/sutarto-pokdarwis.jpg',
    },
    description:
      'Kelompok Sadar Wisata yang mengembangkan potensi wisata pedesaan, alam, dan budaya di Padukuhan Plumbungan.',
  },

  takmir: {
    name: 'Takmir Masjid Plumbungan',
    ketua: {
      name: 'Ero Pranytri',
      position: 'Ketua Takmir Masjid',
      photo: '/images/perangkat/takmir-ero.jpg',
    },
    description:
      'Pengurus kegiatan keagamaan dan kemakmuran masjid di lingkungan Padukuhan Plumbungan.',
  },

  linmas: {
    komandan: {
      name: 'Purwanto',
      position: 'Komandan Linmas (Ndanlinmas)',
      photo: '/images/perangkat/linmas-purwanto.jpg',
    },
    memberCount: 5,
    garduRondaCount: 3,
    description:
      'Satuan Perlindungan Masyarakat (5 anggota) bersama 3 gardu ronda yang menjaga keamanan dan ketertiban wilayah Padukuhan Plumbungan (0 kejadian kriminal & bencana).',
  },
};
