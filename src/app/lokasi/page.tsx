import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { profileData } from "@/data/profile";
import { mapCenter } from "@/data/map";
import { MapPin, Navigation, ExternalLink, Compass } from "lucide-react";

export const metadata: Metadata = {
  title: "Maps Lokasi",
  description:
    "Peta lokasi Google Maps Padukuhan Plumbungan, Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul, D.I. Yogyakarta.",
};

export default function LokasiPage() {
  const { lat, lng } = mapCenter;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  const embedUrl = `https://maps.google.com/maps?q=${lat},${lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <PageLayout>
      <PageHeader
        title="Maps Lokasi"
        description="Lokasi Padukuhan Plumbungan di Google Maps beserta informasi alamat dan petunjuk arah."
        breadcrumbs={[{ name: "Lokasi" }]}
      />

      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Google Maps Embed */}
            <div className="lg:col-span-8">
              <div className="rounded-2xl overflow-hidden border border-[#DCE9DF] bg-[#F8FAF5] shadow-xs">
                <iframe
                  title="Peta Lokasi Padukuhan Plumbungan"
                  src={embedUrl}
                  className="w-full h-[380px] sm:h-[460px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Info & Action Card */}
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-[#F8FAF5] border border-[#DCE9DF] rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-[#166534] text-white flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#166534]">
                      Alamat Padukuhan
                    </div>
                    <h2 className="font-bold text-[#1D2B22] text-base">
                      {profileData.name}
                    </h2>
                  </div>
                </div>

                <p className="text-sm text-[#55665C] leading-relaxed mb-4">
                  {profileData.fullName}, {profileData.kelurahan}, {profileData.kecamatan},{" "}
                  {profileData.kabupaten}, {profileData.provinsi} {profileData.postalCode}.
                </p>

                <div className="text-xs text-[#55665C] bg-white border border-[#DCE9DF] rounded-xl px-3.5 py-2.5 mb-5 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#166534] flex-shrink-0" />
                  <span>
                    Koordinat: <strong className="text-[#1D2B22]">{lat}, {lng}</strong>
                  </span>
                </div>

                <div className="space-y-2.5">
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-[#166534] hover:bg-[#15803D] text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                  >
                    <Navigation className="w-4 h-4" />
                    Petunjuk Arah (Google Maps)
                  </a>
                  <a
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full bg-white hover:bg-[#EDF5EE] text-[#166534] border border-[#DCE9DF] font-semibold py-2.5 rounded-xl transition-colors text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Buka di Google Maps
                  </a>
                </div>
              </div>

              <div className="bg-white border border-[#DCE9DF] rounded-2xl p-6">
                <h3 className="font-bold text-[#1D2B22] text-sm mb-3">
                  Batas Wilayah Padukuhan
                </h3>
                <ul className="space-y-2 text-sm text-[#55665C]">
                  <li>
                    <strong className="text-[#1D2B22]">Utara:</strong> {profileData.borders.north}
                  </li>
                  <li>
                    <strong className="text-[#1D2B22]">Selatan:</strong> {profileData.borders.south}
                  </li>
                  <li>
                    <strong className="text-[#1D2B22]">Timur:</strong> {profileData.borders.east}
                  </li>
                  <li>
                    <strong className="text-[#1D2B22]">Barat:</strong> {profileData.borders.west}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
