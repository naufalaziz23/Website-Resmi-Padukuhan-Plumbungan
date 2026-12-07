'use client';

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { umkmData, umkmCategories } from "@/data/umkm";

export default function UMKMPage() {
  const [category, setCategory] = useState("Semua");

  const filtered = umkmData.filter(
    (u) => category === "Semua" || u.category === category
  );

  return (
    <PageLayout>
      <PageHeader
        title="Potensi Lokal & UMKM"
        description="Katalog usaha mikro, kecil, dan menengah serta potensi lokal warga Padukuhan Plumbungan."
        breadcrumbs={[{ name: "Potensi", href: "/potensi/umkm" }, { name: "UMKM" }]}
      />

      {/* Section 1: Katalog UMKM */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#166534] mb-2">
              Katalog UMKM
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D2B22] mb-2">
              Usaha warga Plumbungan
            </h2>
            <p className="text-[#55665C] text-sm sm:text-base">
              Kuliner, olahan, pertanian, peternakan, dan kerajinan dari Kampung Emas.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap sm:overflow-visible">
              {umkmCategories.map((cat) => {
                const count =
                  cat === "Semua"
                    ? umkmData.length
                    : umkmData.filter((u) => u.category === cat).length;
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

            <div className="text-xs text-[#55665C] flex-shrink-0">
              Menampilkan <strong className="text-[#1D2B22]">{filtered.length}</strong> dari{" "}
              <strong className="text-[#1D2B22]">{umkmData.length}</strong> potensi
            </div>
          </div>

          {/* 3-Column Card Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((umkm) => (
              <div
                key={umkm.id}
                className="bg-white border border-[#DCE9DF] rounded-2xl overflow-hidden hover:border-[#86A98D] hover:shadow-sm transition-all flex flex-col"
              >
                <Link href={`/potensi/umkm/${umkm.id}`} className="relative h-48 block overflow-hidden group">
                  <Image
                    src={umkm.image}
                    alt={umkm.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[#166534] text-[11px] font-semibold px-3 py-1 rounded-full border border-[#DCE9DF]">
                    {umkm.category}
                  </div>
                </Link>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-[#1D2B22] mb-1">
                      <Link href={`/potensi/umkm/${umkm.id}`} className="hover:text-[#166534] transition-colors">
                        {umkm.name}
                      </Link>
                    </h3>
                    <p className="text-[#64746B] text-xs font-medium mb-2.5">
                      Pengelola: {umkm.owner}
                    </p>
                    <p className="text-[#4B5E52] text-sm leading-relaxed line-clamp-3 mb-4 text-justify">
                      {umkm.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#EDF5EE]">
                    <div className="text-xs text-[#64746B] mb-3 truncate">
                      {umkm.products.slice(0, 3).join(" · ")}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <Link
                        href={`/potensi/umkm/${umkm.id}`}
                        className="text-center bg-[#166534] hover:bg-[#15803D] text-white text-xs font-semibold py-2.5 px-3 rounded-full transition-colors"
                      >
                        Lihat detail
                      </Link>
                      <Link
                        href={`/potensi/umkm/${umkm.id}#lokasi`}
                        className="text-center bg-white hover:bg-[#F8FAF5] text-[#1D2B22] border border-[#DCE9DF] text-xs font-semibold py-2.5 px-3 rounded-full transition-colors"
                      >
                        Lihat lokasi
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: CTA Daftarkan Usaha */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="bg-[#1C4527] rounded-2xl p-7 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Punya usaha atau potensi baru?
              </h2>
              <p className="text-white/80 text-sm mt-1.5 max-w-xl">
                Daftarkan ke pemerintah padukuhan agar masuk katalog dan dipromosikan kepada pengunjung Kampung Emas.
              </p>
            </div>
            <Link
              href="/kontak"
              className="inline-flex items-center justify-center bg-[#E8A23A] hover:bg-[#d9932b] text-[#1D2B22] font-semibold text-sm px-6 py-3 rounded-full transition-colors flex-shrink-0"
            >
              Daftarkan usaha
            </Link>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
