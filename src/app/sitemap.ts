import type { MetadataRoute } from "next";

const baseUrl = "https://website-resmi-padukuhan-plumbungan.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const halaman = [
    "",
    "/profil",
    "/fasilitas",
    "/potensi/umkm",
    "/galeri",
    "/lokasi",
    "/kontak",
  ];

  return halaman.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
