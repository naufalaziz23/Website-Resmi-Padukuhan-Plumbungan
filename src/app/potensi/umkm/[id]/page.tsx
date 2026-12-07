import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageLayout } from "@/components/layout/PageLayout";
import { UmkmDetailGallery } from "@/components/potensi/UmkmDetailGallery";
import { umkmData } from "@/data/umkm";
import { MapPin, ExternalLink, MessageCircle } from "lucide-react";

export function generateStaticParams() {
  return umkmData.map((item) => ({ id: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const umkm = umkmData.find((item) => item.id === id);
  if (!umkm) {
    return { title: "Potensi Tidak Ditemukan" };
  }
  return {
    title: `${umkm.name} | Potensi & UMKM`,
    description: umkm.description.slice(0, 155),
  };
}

export default async function UMKMDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const umkm = umkmData.find((item) => item.id === id);

  if (!umkm) {
    notFound();
  }

  const galleryImages = [umkm.image];

  const otherItems = umkmData.filter((item) => item.id !== umkm.id).slice(0, 3);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${umkm.name}, ${umkm.address}`
  )}`;

  return (
    <PageLayout>
      {/* Breadcrumb Bar */}
      <div className="bg-[#EDF5EE] border-b border-[#DCE9DF]">
        <div className="container-custom py-3.5">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[#55665C] flex items-center flex-wrap gap-1.5"
          >
            <Link href="/" className="hover:text-[#166534] hover:underline">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/potensi/umkm" className="hover:text-[#166534] hover:underline">
              Potensi
            </Link>
            <span>/</span>
            <Link href="/potensi/umkm" className="hover:text-[#166534] hover:underline">
              UMKM
            </Link>
            <span>/</span>
            <span className="text-[#166534] font-semibold">{umkm.name}</span>
          </nav>
        </div>
      </div>

      {/* Section 1: Gallery & Key Info */}
      <section className="py-10 md:py-12 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <UmkmDetailGallery name={umkm.name} images={galleryImages} />
            </div>

            <div className="lg:col-span-4">
              <div className="bg-white border border-[#DCE9DF] rounded-2xl p-6">
                <span className="inline-block bg-[#DCFCE7] text-[#166534] text-xs font-semibold px-3 py-1 rounded-full mb-3">
                  {umkm.category}
                </span>
                <h1 className="text-xl sm:text-2xl font-bold text-[#1D2B22] leading-snug">
                  {umkm.name}
                </h1>
                <p className="text-xs sm:text-sm text-[#64746B] mt-1 pb-4 mb-4 border-b border-[#DCE9DF]">
                  Pengelola: {umkm.owner}
                </p>

                <dl className="space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64746B] flex-shrink-0">Jam buka</dt>
                    <dd className="text-[#1D2B22] font-medium text-right">
                      {umkm.hours || "Setiap hari (sesuai jadwal usaha)"}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64746B] flex-shrink-0">Alamat</dt>
                    <dd className="text-[#1D2B22] font-medium text-right">
                      {umkm.address}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#64746B] flex-shrink-0">Kategori</dt>
                    <dd className="text-[#1D2B22] font-semibold text-right">
                      {umkm.category}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 space-y-2.5">
                  <a
                    href="#lokasi"
                    className="block w-full text-center bg-[#166534] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm py-3 rounded-full transition-colors"
                  >
                    Lihat lokasi
                  </a>
                  {umkm.phone && (
                    <a
                      href={`https://wa.me/${umkm.phone}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 w-full bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#166534] font-semibold text-xs sm:text-sm py-3 rounded-full transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Hubungi via WhatsApp
                    </a>
                  )}
                  <Link
                    href="/potensi/umkm"
                    className="block w-full text-center bg-white hover:bg-[#F8FAF5] text-[#1D2B22] border border-[#DCE9DF] font-semibold text-xs sm:text-sm py-3 rounded-full transition-colors"
                  >
                    Kembali ke katalog
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Tentang Usaha & Lokasi */}
      <section className="py-12 md:py-14 bg-[#EDF5EE] border-y border-[#DCE9DF]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Tentang Usaha */}
            <div className="lg:col-span-8 bg-white border border-[#DCE9DF] rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#1D2B22] mb-3">
                Tentang usaha
              </h2>
              <div className="text-[#4B5E52] text-sm sm:text-base leading-relaxed whitespace-pre-line text-justify mb-6">
                {umkm.description}
              </div>

              <h3 className="text-sm font-bold text-[#1D2B22] mb-3">
                Produk & layanan
              </h3>
              <div className="flex flex-wrap gap-2">
                {umkm.products.map((product) => (
                  <span
                    key={product}
                    className="bg-[#F4F8F4] border border-[#DCE9DF] text-[#166534] text-xs font-medium px-3.5 py-1.5 rounded-full"
                  >
                    {product}
                  </span>
                ))}
              </div>
            </div>

            {/* Lokasi */}
            <div
              id="lokasi"
              className="lg:col-span-4 bg-white border border-[#DCE9DF] rounded-2xl p-6 scroll-mt-24"
            >
              <h2 className="text-lg font-bold text-[#1D2B22] mb-4">Lokasi</h2>

              {/* Stylized Map Preview */}
              <div className="relative h-44 rounded-xl bg-[#F4F8F4] border border-[#DCE9DF] overflow-hidden flex items-center justify-center p-4">
                <div className="absolute inset-0 grid grid-cols-3 gap-2 p-2.5 opacity-60 pointer-events-none">
                  <div className="bg-[#DCE9DF] rounded-lg col-span-2 row-span-2" />
                  <div className="bg-[#DCE9DF] rounded-lg" />
                  <div className="bg-[#E5EFE6] rounded-lg" />
                  <div className="bg-[#E5EFE6] rounded-lg col-span-2" />
                  <div className="bg-[#DCE9DF] rounded-lg" />
                </div>

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-8 h-8 rounded-full bg-[#166534] text-white flex items-center justify-center shadow-sm mb-2">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="bg-white/95 border border-[#DCE9DF] rounded-lg px-3 py-1.5 shadow-xs max-w-[210px]">
                    <div className="text-[11px] font-bold text-[#1D2B22] truncate">
                      {umkm.name}
                    </div>
                    <div className="text-[10px] text-[#55665C]">
                      Kampung Emas, Plumbungan
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#55665C] leading-relaxed mt-3 mb-4">
                {umkm.address}
              </p>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#166534] hover:bg-[#15803D] text-white font-semibold text-xs sm:text-sm py-3 rounded-full transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Buka di Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Potensi Lainnya */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1D2B22] mb-6">
            Potensi lainnya
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[#DCE9DF] rounded-2xl overflow-hidden flex flex-col hover:border-[#86A98D] transition-colors"
              >
                <Link href={`/potensi/umkm/${item.id}`} className="relative h-44 block overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block bg-[#EDF5EE] text-[#166534] text-[11px] font-semibold px-2.5 py-0.5 rounded-full mb-2">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-[#1D2B22] text-base mb-4">
                      {item.name}
                    </h3>
                  </div>
                  <Link
                    href={`/potensi/umkm/${item.id}`}
                    className="block w-full text-center bg-[#166534] hover:bg-[#15803D] text-white text-xs font-semibold py-2.5 rounded-full transition-colors"
                  >
                    Lihat detail
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
