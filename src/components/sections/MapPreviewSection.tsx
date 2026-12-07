import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { mapMarkers } from "@/data/map";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/shared/MotionPrimitives";
import { ImageWithFallback } from "@/components/shared/ImageWithFallback";

const markerIcons: Record<string, string> = {
  balai: "🏛️",
  masjid: "🕌",
  posyandu: "🏥",
  sekolah: "🏫",
  rt: "🏘️",
};

const markerColors: Record<string, string> = {
  balai: "bg-blue-50 text-blue-800 border-blue-200",
  masjid: "bg-green-50 text-green-800 border-green-200",
  posyandu: "bg-red-50 text-red-800 border-red-200",
  sekolah: "bg-yellow-50 text-yellow-800 border-yellow-200",
  rt: "bg-gray-50 text-gray-800 border-gray-200",
};

export function MapPreviewSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <FadeInUp>
          <SectionHeader
            label="Peta Wilayah"
            title="Wilayah Padukuhan Plumbungan"
            description="Peta interaktif yang menampilkan lokasi fasilitas umum dan batas wilayah padukuhan."
          />
        </FadeInUp>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Visual map card */}
          <FadeInUp delay={0.08} className="lg:col-span-2 group relative bg-brand-cream rounded-2xl overflow-hidden border border-gray-200 min-h-80 flex items-center justify-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&q=80"
              alt="Pratinjau Peta Wilayah Padukuhan Plumbungan"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover opacity-35 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-cream/95 via-brand-cream/75 to-brand-cream/65" />
            <div className="relative z-10 text-center p-8">
              <div className="w-14 h-14 bg-brand-green text-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                <MapPin className="w-7 h-7" />
              </div>
              <h3 className="text-brand-dark font-semibold text-lg mb-2">Peta Interaktif Tersedia</h3>
              <p className="text-brand-muted text-sm mb-6 max-w-sm mx-auto">
                Buka halaman peta untuk menjelajahi peta interaktif wilayah Padukuhan Plumbungan
                beserta titik fasilitas umum berbasis OpenStreetMap.
              </p>
              <Link
                href="/peta"
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-secondary text-white font-semibold px-6 py-3 rounded-lg transition-all hover:-translate-y-0.5 shadow-xs text-sm"
              >
                <MapPin className="w-4 h-4" />
                Buka Peta Interaktif
              </Link>
            </div>
          </FadeInUp>

          {/* Facility list */}
          <div>
            <h3 className="font-semibold text-brand-dark text-sm mb-3">Fasilitas Umum</h3>
            <StaggerContainer className="space-y-3">
              {mapMarkers.map((marker) => (
                <StaggerItem key={marker.id}>
                  <div
                    className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200 ${markerColors[marker.type]}`}
                  >
                    <span className="text-xl flex-shrink-0">{markerIcons[marker.type]}</span>
                    <div className="min-w-0">
                      <div className="font-medium leading-snug">{marker.name}</div>
                      {marker.description && (
                        <div className="text-xs opacity-80 mt-0.5">{marker.description}</div>
                      )}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <Link
              href="/peta"
              className="inline-flex items-center gap-1.5 text-brand-green text-sm font-medium mt-4 hover:gap-3 transition-all"
            >
              Lihat peta lengkap
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
