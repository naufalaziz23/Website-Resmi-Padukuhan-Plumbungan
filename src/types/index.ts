// =============================================
// TYPE DEFINITIONS - PORTAL INFORMASI PADUKUHAN
// =============================================

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  publishedAt: string;
  featured: boolean;
  tags: string[];
}

export interface AgendaItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  category: string;
  organizer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirements: string[];
  procedure: string[];
  serviceHours: string;
  contact: string;
  note?: string;
}

export interface GovernmentOfficer {
  id: string;
  name: string;
  position: string;
  photo: string;
  phone?: string;
  rt?: string;
  rw?: string;
}

export interface UMKMItem {
  id: string;
  name: string;
  owner: string;
  category: string;
  description: string;
  products: string[];
  image: string;
  gallery?: string[];
  hours?: string;
  address: string;
  phone: string; // Replace with real WhatsApp number
  instagram?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
}

export interface DevelopmentProject {
  id: string;
  title: string;
  description: string;
  budget: number;
  source: string;
  year: number;
  status: 'selesai' | 'dalam-proses' | 'perencanaan';
  progress: number;
  image?: string;
  location: string;
}

export interface StatisticsData {
  population: {
    male: number;
    female: number;
    total: number;
  };
  households: number;
  rt: number;
  rw: number;
  ageGroups: { label: string; value: number }[];
  education: { label: string; value: number }[];
  occupation: { label: string; value: number }[];
}

export interface MapMarker {
  id: string;
  name: string;
  type: 'balai' | 'masjid' | 'posyandu' | 'sekolah' | 'keamanan' | 'umkm' | 'rt';
  lat: number;
  lng: number;
  description?: string;
  letter?: string;
  image?: string;
  href?: string;
}

export interface ProfileData {
  name: string;
  fullName: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  postalCode: string;
  coordinates: { lat: number; lng: number };
  area: string;
  description: string;
  history: string;
  vision: string;
  mission: string[];
  borders: {
    north: string;
    south: string;
    east: string;
    west: string;
  };
  rtCount: number;
  rwCount: number;
}
