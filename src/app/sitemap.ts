import { MetadataRoute } from "next";

const BASE_URL = "https://padukuhanplumbungan.go.id"; // [GANTI] dengan URL domain asli

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 },
    { url: `${BASE_URL}/profil`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.8 },
    { url: `${BASE_URL}/fasilitas`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/potensi/umkm`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${BASE_URL}/galeri`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.6 },
    { url: `${BASE_URL}/kontak`, lastModified: new Date(), changeFrequency: "yearly" as const, priority: 0.5 },
  ];

  return staticPages;
}
