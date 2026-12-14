'use client';

import { useState } from "react";
import Image from "next/image";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { galleryData, galleryCategories } from "@/data/gallery";
import { X } from "lucide-react";

export default function GaleriPage() {
  const [category, setCategory] = useState("Semua");
  const [lightbox, setLightbox] = useState<string | null>(null);

  const filtered = galleryData.filter(
    (g) => category === "Semua" || g.category === category
  );

  const selectedItem = galleryData.find((g) => g.id === lightbox);

  return (
    <PageLayout>
      <PageHeader
        title="Galeri Foto & Video"
        description="Dokumentasi foto kegiatan, fasilitas, potensi warga, dan video Padukuhan Plumbungan."
        breadcrumbs={[{ name: "Galeri" }]}
      />

      <div className="container-custom py-12 md:py-16">
        {/* Featured Video */}
        <div className="mb-12 bg-[#F8FAF5] border border-[#DCE9DF] rounded-2xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1D2B22]">
                Profil & Potensi Padukuhan Plumbungan
              </h2>
            </div>
            <span className="text-xs font-medium text-[#55665C]">
              Durasi 05:18 · Klik untuk memutar
            </span>
          </div>
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-[#DCE9DF]">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/images/plumbungan/sampul-video-promosi.jpg"
              className="w-full h-full object-contain"
            >
              <source src="/videos/promosi-plumbungan.mp4" type="video/mp4" />
              Browser Anda tidak mendukung pemutaran video HTML5.
            </video>
          </div>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                category === cat ? "bg-brand-green text-white" : "bg-brand-cream text-brand-muted hover:text-brand-dark"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              onClick={() => setLightbox(item.id)}
            >
              <Image src={item.image} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                <div className="p-3 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-xs font-medium line-clamp-1">{item.title}</div>
                  <div className="text-xs opacity-70">{item.category}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-brand-muted">
            <div className="text-4xl mb-4">🖼️</div>
            <div className="font-semibold">Belum ada foto untuk kategori ini</div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox && selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white p-2"
            onClick={() => setLightbox(null)}
          >
            <X className="w-6 h-6" />
          </button>
          <div className="relative max-w-4xl max-h-[85vh] w-full" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full" style={{ aspectRatio: "16/10" }}>
              <Image src={selectedItem.image} alt={selectedItem.title} fill className="object-contain" />
            </div>
            <div className="text-white text-center mt-4">
              <div className="font-semibold">{selectedItem.title}</div>
              <div className="text-white/60 text-sm mt-1">{selectedItem.description}</div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
