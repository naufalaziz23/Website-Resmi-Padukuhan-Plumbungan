'use client';

import { useState } from "react";
import Image from "next/image";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { facilitiesData, facilityCategories } from "@/data/facilities";
import { MapPin, Building2, X } from "lucide-react";

export default function FasilitasPage() {
  const [category, setCategory] = useState("Semua");
  const [activePhotoIdx, setActivePhotoIdx] = useState<Record<string, number>>({});
  const [lightboxImage, setLightboxImage] = useState<{ src: string; title: string } | null>(null);

  const filtered = facilitiesData.filter(
    (f) => category === "Semua" || f.category === category
  );

  return (
    <PageLayout>
      <PageHeader
        title="Fasilitas Padukuhan"
        description="Sarana ibadah, pemerintahan, akses wilayah, dan keamanan lingkungan Padukuhan Plumbungan."
        breadcrumbs={[{ name: "Fasilitas" }]}
        rightContent={
          <div className="bg-white/95 backdrop-blur-xs border border-[#DCE9DF] rounded-2xl p-4 sm:p-5 shadow-2xs flex items-center gap-4">
            <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] text-[#166534] flex items-center justify-center flex-shrink-0">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#1D2B22]">
                {facilitiesData.length} Fasilitas Utama
              </div>
              <div className="text-xs text-[#64746B] mt-0.5">
                Masjid, Balai, Gapura & Gardu Ronda
              </div>
            </div>
          </div>
        }
      />

      <div className="container-custom py-12 md:py-16">
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {facilityCategories.map((cat) => {
            const count =
              cat === "Semua"
                ? facilitiesData.length
                : facilitiesData.filter((f) => f.category === cat).length;
            const active = category === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0 transition-colors ${
                  active
                    ? "bg-[#166534] text-white"
                    : "bg-white text-[#4B5E52] border border-[#DCE9DF] hover:border-[#86A98D] hover:text-[#1D2B22]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-[#EDF5EE] text-[#166534]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((item) => {
            const idx = activePhotoIdx[item.id] ?? 0;
            const currentPhoto = item.images[idx] ?? item.images[0];

            return (
              <div
                key={item.id}
                className="bg-white border border-[#DCE9DF] rounded-2xl overflow-hidden hover:border-[#86A98D] transition-colors flex flex-col"
              >
                {/* Main Photo */}
                <button
                  type="button"
                  onClick={() => setLightboxImage({ src: currentPhoto, title: item.name })}
                  className="relative h-60 sm:h-72 w-full block overflow-hidden group text-left"
                >
                  <Image
                    src={currentPhoto}
                    alt={item.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#166534] text-xs font-semibold px-3 py-1 rounded-full border border-[#DCE9DF]">
                    {item.category}
                  </div>
                </button>

                {/* Thumbnail Strip if multiple photos */}
                {item.images.length > 1 && (
                  <div className="px-5 pt-3 flex items-center gap-2 overflow-x-auto">
                    {item.images.map((imgSrc, imgIdx) => (
                      <button
                        key={imgSrc}
                        type="button"
                        onClick={() =>
                          setActivePhotoIdx((prev) => ({ ...prev, [item.id]: imgIdx }))
                        }
                        aria-label={`Lihat foto ${imgIdx + 1} ${item.name}`}
                        className={`relative w-16 h-11 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all ${
                          idx === imgIdx
                            ? "border-[#166534] ring-2 ring-[#166534]/20"
                            : "border-[#DCE9DF] opacity-75 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={imgSrc}
                          alt={`${item.name} ${imgIdx + 1}`}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-[#1D2B22] mb-2">
                      {item.name}
                    </h2>
                    <p className="text-[#4B5E52] text-sm leading-relaxed text-left sm:text-justify mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EDF5EE] flex items-center gap-2 text-xs text-[#55665C]">
                    <MapPin className="w-3.5 h-3.5 text-[#166534] flex-shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-white/95 rounded-full flex items-center justify-center text-[#1D2B22] hover:bg-white shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-[#1D2B22]">
              <Image
                src={lightboxImage.src}
                alt={lightboxImage.title}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="p-4 text-sm font-bold text-[#1D2B22]">
              {lightboxImage.title}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
