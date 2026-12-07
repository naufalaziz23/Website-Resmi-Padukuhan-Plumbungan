// =============================================
// DATA PROFIL PADUKUHAN PLUMBUNGAN
// Sumber: Data Monografi Padukuhan Plumbungan Th. 2026
// =============================================

import { ProfileData } from '@/types';

export interface ExtendedProfileData extends ProfileData {
  tipologi: string;
  tingkatPerkembangan: string;
  dasarHukum: string;
  orbitasi: {
    desa: string;
    kecamatan: string;
    kabupaten: string;
    provinsi: string;
  };
}

export const profileData: ExtendedProfileData = {
  name: 'Padukuhan Plumbungan',
  fullName: 'Padukuhan Plumbungan',
  kelurahan: 'Kalurahan Putat',
  kecamatan: 'Kapanewon Patuk',
  kabupaten: 'Kabupaten Gunungkidul',
  provinsi: 'Daerah Istimewa Yogyakarta',
  postalCode: '55862',
  // Koordinat pusat Padukuhan Plumbungan / Kampung Emas (Putat, Patuk, Gunungkidul)
  coordinates: { lat: -7.869056, lng: 110.542972 },
  area: '52,3902 Ha',
  tipologi: 'Pertanian',
  tingkatPerkembangan: 'Desa Swakarya',
  dasarHukum: 'Permendagri No. 192 Tahun 2012',
  description:
    'Padukuhan Plumbungan merupakan salah satu padukuhan yang terletak di Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta. Dengan luas wilayah 52,3902 Ha dan tipologi pertanian, masyarakat Padukuhan Plumbungan hidup rukun dalam semangat gotong royong serta menjaga kelestarian alam dan budaya lokal.',
  history:
    'Padukuhan Plumbungan merupakan bagian dari Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul yang tumbuh sebagai wilayah agraris dengan karakteristik Desa Swakarya. Kehidupan sosial masyarakatnya ditopang oleh nilai kebersamaan dan gotong royong melalui berbagai kelembagaan aktif seperti LPMP, TP PKK, Karang Taruna Bhakti Muda, Kelompok Tani Ngudi Subur, Pokdarwis, serta peran aktif warga di empat wilayah RT (RT 14 hingga RT 17) dalam naungan RW 04.',
  vision:
    'Terwujudnya Padukuhan Plumbungan yang Tertib, Demokratis, dan Pandai menuju kehidupan masyarakat yang sejahtera dan bermartabat.',
  mission: [
    'Tertib: Membangun kehidupan masyarakat yang taat aturan, menjaga keamanan dan ketertiban lingkungan, serta menumbuhkan kesadaran bersama.',
    'Demokratis: Menjalankan pemerintahan yang mengutamakan musyawarah mufakat, mendengar aspirasi seluruh warga, dan menjunjung keterbukaan.',
    'Pandai: Meningkatkan kualitas pengetahuan dan keterampilan warga, mendukung kemajuan pendidikan, serta membentuk masyarakat yang cerdas dan berdaya saing.',
  ],
  borders: {
    north: 'Padukuhan Kepil',
    south: 'Padukuhan Gambiran',
    east: 'Padukuhan Bobung',
    west: 'Padukuhan Gumawang',
  },
  orbitasi: {
    desa: '3 Km',
    kecamatan: '8 Km',
    kabupaten: '15 Km',
    provinsi: '24 Km',
  },
  rtCount: 4, // RT 14, RT 15, RT 16, RT 17
  rwCount: 1, // RW 04
};

export const dukuhData = {
  name: 'Sulistyo',
  position: 'Dukuh Plumbungan',
  photo: '/images/perangkat/sulistyo-dukuh.jpg',
  phone: '+62 819-9500-3030',
  address: 'Padukuhan Plumbungan, RW 04, Kalurahan Putat, Kapanewon Patuk, Gunungkidul',
  greeting:
    'Assalamu\'alaikum Warahmatullahi Wabarakatuh. Puji syukur kami panjatkan ke hadirat Allah SWT atas segala limpahan rahmat dan karunia-Nya. Selamat datang di portal informasi resmi Padukuhan Plumbungan, Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul. Melalui portal ini, kami berkomitmen menghadirkan keterbukaan informasi pemerintahan, data monografi, serta layanan warga yang lebih mudah diakses. Mari kita terus jaga semangat guyub rukun dan gotong royong demi Padukuhan Plumbungan yang semakin maju dan sejahtera.',
};
