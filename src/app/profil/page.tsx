import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  BookOpen,
  MapPin,
  Compass,
  LayoutGrid,
  User,
} from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import { AnimatedCounter } from "@/components/shared/MotionPrimitives";
import { LembagaAnimatedAvatar } from "@/components/shared/AnimatedIllustrations";
import { profileData, dukuhData } from "@/data/profile";
import { governmentOfficers } from "@/data/government";
import { statisticsData } from "@/data/statistics";
import { umkmData } from "@/data/umkm";

export const metadata: Metadata = {
  title: "Profil Padukuhan",
  description: `Mengenal sejarah, visi, misi, dan perangkat pemerintah ${profileData.name}, ${profileData.kelurahan}, ${profileData.kecamatan}, ${profileData.kabupaten}.`,
};

export default function ProfilPage() {
  const rwRtList = [
    ...governmentOfficers.rw.map((rw) => ({
      id: rw.id,
      role: rw.position,
      name: rw.name,
      photo: rw.photo,
    })),
    ...governmentOfficers.rt.map((rt) => ({
      id: rt.id,
      role: rt.position,
      name: rt.name,
      photo: rt.photo,
    })),
  ];

  const lembagaList = [
    {
      role: governmentOfficers.pkk.ketua.position,
      name: governmentOfficers.pkk.ketua.name,
      photo: governmentOfficers.pkk.ketua.photo,
    },
    {
      role: governmentOfficers.karangTaruna.ketua.position,
      name: governmentOfficers.karangTaruna.ketua.name,
      photo: governmentOfficers.karangTaruna.ketua.photo,
    },
    {
      role: governmentOfficers.pokdarwis.ketua.position,
      name: governmentOfficers.pokdarwis.ketua.name,
      photo: governmentOfficers.pokdarwis.ketua.photo,
    },
    {
      role: governmentOfficers.kelompokTani.ketua.position,
      name: governmentOfficers.kelompokTani.ketua.name,
      photo: governmentOfficers.kelompokTani.ketua.photo,
    },
    {
      role: governmentOfficers.lpmp.ketua.position,
      name: governmentOfficers.lpmp.ketua.name,
      photo: governmentOfficers.lpmp.ketua.photo,
    },
    {
      role: governmentOfficers.takmir.ketua.position,
      name: governmentOfficers.takmir.ketua.name,
      photo: governmentOfficers.takmir.ketua.photo,
    },
    {
      role: governmentOfficers.linmas.komandan.position,
      name: governmentOfficers.linmas.komandan.name,
      photo: governmentOfficers.linmas.komandan.photo,
    },
  ];

  return (
    <PageLayout>
      {/* Hero Header Banner */}
      <section className="relative bg-[#1C4527] text-white overflow-hidden">
        {/* Decorative Organic Circles */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -top-16 right-8 sm:right-16 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-white/[0.06]" />
          <div className="absolute -bottom-8 right-6 sm:right-20 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[#D4A438]/30" />
        </div>

        <div className="container-custom relative py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#D4A438] mb-3 flex items-center gap-1.5">
            <Link href="/" className="hover:underline">
              Beranda
            </Link>
            <span className="text-white/50">/</span>
            <span>Profil</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Profil Padukuhan
          </h1>
          <p className="text-white/80 text-sm sm:text-base mt-2.5 max-w-2xl leading-relaxed">
            Mengenal sejarah, visi, dan perangkat pemerintah {profileData.name}.
          </p>
        </div>
      </section>

      {/* Section 1: Visi & Misi */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Visi Card (Dark Forest Green) */}
            <div className="bg-[#1C4527] rounded-2xl p-7 md:p-9 flex flex-col justify-center">
              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-[#D4A438] mb-4">
                Visi
              </h2>
              <p className="text-xl sm:text-2xl font-semibold text-white leading-relaxed text-left">
                {profileData.vision}
              </p>
            </div>

            {/* Misi Card (Soft Off-White) */}
            <div className="bg-[#F5F7F2] border border-[#DCE9DF] rounded-2xl p-7 md:p-9 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-wider text-[#166534] mb-4">
                  Misi
                </h2>
                <ul className="space-y-3.5">
                  {profileData.mission.map((item, idx) => {
                    const colonIndex = item.indexOf(":");
                    const title = colonIndex > -1 ? item.slice(0, colonIndex) : "";
                    const body = colonIndex > -1 ? item.slice(colonIndex + 1).trim() : item;

                    return (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#1D2B22]">
                        <CheckCircle2 className="w-5 h-5 text-[#166534] flex-shrink-0 mt-0.5" />
                        <span className="leading-relaxed text-left">
                          {title && <strong className="text-[#166534]">{title}: </strong>}
                          {body}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="mt-5 pt-4 border-t border-[#DCE9DF] text-xs font-semibold text-[#166534]">
                TERDEPAN: Tertib, Demokratis, Pandai ·{" "}
                <span className="font-normal italic text-[#55665C]">
                  Bersama membangun padukuhan yang lebih baik
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Green Stats Strip */}
      <section className="bg-[#1C4527] py-10 md:py-12 text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#D4A438]">
                <AnimatedCounter value={statisticsData.rt} />
              </div>
              <div className="text-white/80 text-xs sm:text-sm mt-1.5">RT (RT 14 - 17)</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#D4A438]">
                <AnimatedCounter value={statisticsData.households} />
              </div>
              <div className="text-white/80 text-xs sm:text-sm mt-1.5">Kepala keluarga</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#D4A438]">
                <AnimatedCounter value={umkmData.length} />
              </div>
              <div className="text-white/80 text-xs sm:text-sm mt-1.5">Usaha warga (UMKM)</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#D4A438]">
                <AnimatedCounter value={lembagaList.length} />
              </div>
              <div className="text-white/80 text-xs sm:text-sm mt-1.5">Lembaga kemasyarakatan</div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Sejarah & Gambaran Umum */}
      <section className="py-14 md:py-20 bg-[#F4F7F2]">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="text-xs font-bold uppercase tracking-widest text-[#166534] mb-2">
              Sejarah & Gambaran Umum
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D2B22] mb-2">
              Mengenal Padukuhan Plumbungan
            </h2>
            <p className="text-[#55665C] text-sm sm:text-base">
              Asal-usul, letak geografis, batas wilayah, dan pembagian RT/RW Padukuhan Plumbungan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Card 1: Asal-usul & Sejarah */}
            <div className="bg-white border border-[#DCE9DF] rounded-2xl p-6">
              <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] text-[#166534] flex items-center justify-center mb-4">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#1D2B22] text-base mb-2">Gambaran Umum</h3>
              <p className="text-[#55665C] text-sm leading-relaxed text-left sm:text-justify">
                {profileData.history}
              </p>
            </div>

            {/* Card 2: Letak Geografis */}
            <div className="bg-white border border-[#DCE9DF] rounded-2xl p-6">
              <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] text-[#15803D] flex items-center justify-center mb-4">
                <MapPin className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#1D2B22] text-base mb-2">Letak Geografis</h3>
              <p className="text-[#55665C] text-sm leading-relaxed mb-3 text-left sm:text-justify">
                {profileData.kelurahan}, {profileData.kecamatan}, {profileData.kabupaten} ({profileData.postalCode}).
              </p>
              <div className="text-xs text-[#64746B] space-y-1">
                <div>Luas wilayah: <strong className="text-[#1D2B22]">{profileData.area}</strong></div>
                <div>Tipologi: <strong className="text-[#1D2B22]">{profileData.tipologi}</strong></div>
                <div>Tingkat: <strong className="text-[#1D2B22]">{profileData.tingkatPerkembangan}</strong></div>
              </div>
            </div>

            {/* Card 3: Batas Wilayah */}
            <div className="bg-white border border-[#DCE9DF] rounded-2xl p-6">
              <div className="w-9 h-9 rounded-lg bg-[#DCE9DF] text-[#26352C] flex items-center justify-center mb-4">
                <Compass className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#1D2B22] text-base mb-2">Batas Wilayah</h3>
              <ul className="text-[#55665C] text-sm space-y-1.5">
                <li><strong className="text-[#1D2B22]">Utara:</strong> {profileData.borders.north}</li>
                <li><strong className="text-[#1D2B22]">Timur:</strong> {profileData.borders.east}</li>
                <li><strong className="text-[#1D2B22]">Selatan:</strong> {profileData.borders.south}</li>
                <li><strong className="text-[#1D2B22]">Barat:</strong> {profileData.borders.west}</li>
              </ul>
            </div>

            {/* Card 4: Pembagian Wilayah */}
            <div className="bg-white border border-[#DCE9DF] rounded-2xl p-6">
              <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] text-[#166534] flex items-center justify-center mb-4">
                <LayoutGrid className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-[#1D2B22] text-base mb-2">Pembagian Wilayah</h3>
              <p className="text-[#55665C] text-sm mb-3">
                RW 04 ({profileData.rwCount} RW · {profileData.rtCount} RT aktif)
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["RT 14", "RT 15", "RT 16", "RT 17"].map((rt) => (
                  <span
                    key={rt}
                    className="bg-[#DCFCE7] text-[#166534] text-xs font-semibold px-2.5 py-1 rounded-md"
                  >
                    {rt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-white overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-6 sm:h-9 block" preserveAspectRatio="none">
          <path d="M0 0 H1440 V12 C 980 44, 460 44, 0 28 Z" fill="#F4F7F2" />
        </svg>
      </div>

      {/* Section 3: Struktur Kepengurusan */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-widest text-[#166534] mb-2">
              Struktur Kepengurusan
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D2B22] mb-2">
              Pengurus & lembaga padukuhan
            </h2>
            <p className="text-[#55665C] text-sm sm:text-base">
              Dukuh, Ketua RW dan RT, serta lembaga kemasyarakatan Padukuhan Plumbungan.
            </p>
          </div>

          {/* Dukuh (Kepala Padukuhan) */}
          <div className="mb-10">
            <h3 className="text-sm font-bold text-[#1D2B22] mb-4">Dukuh (Kepala Padukuhan)</h3>
            <div className="bg-[#E5EFE6] border border-[#D7E6D9] rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative w-24 h-24 rounded-full overflow-hidden bg-white border-2 border-[#D4A438] flex items-center justify-center text-[#166534] flex-shrink-0">
                {dukuhData.photo ? (
                  <Image
                    src={dukuhData.photo}
                    alt={`Foto ${dukuhData.name}`}
                    fill
                    sizes="96px"
                    className="object-cover object-center"
                  />
                ) : (
                  <User className="w-10 h-10" />
                )}
              </div>
              <div className="flex-1">
                <div className="text-xl font-bold text-[#1D2B22]">{dukuhData.name}</div>
                <div className="text-sm font-semibold text-[#166534] mt-0.5">
                  Dukuh Padukuhan Plumbungan
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    href="/kontak"
                    className="inline-flex items-center gap-2 bg-[#166534] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
                  >
                    Hubungi Padukuhan
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Ketua RW & RT (5 Columns) */}
          <div className="mb-10">
            <h3 className="text-sm font-bold text-[#1D2B22] mb-4">Ketua RW & RT</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {rwRtList.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE9DF] rounded-xl p-5 text-center hover:border-[#86A98D] transition-colors"
                >
                  <div className="relative w-20 h-20 rounded-full overflow-hidden bg-[#E5EFE6] text-[#166534] flex items-center justify-center mx-auto mb-3 border-2 border-[#D4A438]">
                    {item.photo ? (
                      <Image
                        src={item.photo}
                        alt={`Foto ${item.name}`}
                        fill
                        sizes="80px"
                        className="object-cover object-center"
                      />
                    ) : (
                      <User className="w-7 h-7" />
                    )}
                  </div>
                  <div className="font-bold text-[#1D2B22] text-sm">{item.role}</div>
                  <div className="text-[#55665C] text-xs mt-1">{item.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Lembaga Kemasyarakatan */}
          <div>
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3 className="text-sm font-bold text-[#1D2B22]">Lembaga kemasyarakatan</h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {lembagaList.map((item) => (
                <div
                  key={item.role}
                  className="bg-white border border-[#DCE9DF] rounded-xl p-5 text-center hover:border-[#86A98D] transition-colors"
                >
                  <div className="relative w-20 h-20 rounded-full overflow-hidden bg-[#E5EFE6] text-[#166534] flex items-center justify-center mx-auto mb-3 border-2 border-[#D4A438]">
                    {item.photo ? (
                      <Image
                        src={item.photo}
                        alt={`Foto ${item.name}`}
                        fill
                        sizes="80px"
                        className="object-cover object-center"
                      />
                    ) : (
                      <LembagaAnimatedAvatar role={item.role} />
                    )}
                  </div>
                  <div className="font-bold text-[#1D2B22] text-sm">{item.role}</div>
                  <div className="text-[#55665C] text-xs mt-1">{item.name}</div>
                </div>
              ))}
            </div>

            {/* Kader Padukuhan */}
            <div className="mt-5 bg-[#F5F7F2] border border-[#DCE9DF] rounded-xl p-5">
              <div className="text-xs font-bold uppercase tracking-wider text-[#166534] mb-3">
                Kader Padukuhan
              </div>
              <div className="flex flex-wrap gap-2">
                {governmentOfficers.pkk.kader.map((nama) => (
                  <span
                    key={nama}
                    className="bg-white border border-[#DCE9DF] text-[#1D2B22] text-xs font-medium px-3 py-1.5 rounded-full"
                  >
                    {nama}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
