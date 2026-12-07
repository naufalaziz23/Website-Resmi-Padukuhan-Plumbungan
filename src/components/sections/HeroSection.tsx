'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MessageSquare } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative -mt-16 pt-16 min-h-[82vh] md:min-h-[88vh] flex items-center justify-center overflow-hidden bg-[#1A2920]">
      {/* Full-bleed Background Photo */}
      <div className="absolute inset-0">
        <Image
          src="/images/plumbungan/pemandangan-3.jpg"
          alt="Pemandangan alam dan rumah warga Padukuhan Plumbungan"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Dark Readability Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/45 to-black/65" />

      {/* Centered Content */}
      <div className="relative z-10 container-custom text-center text-white py-16">
        <motion.h1
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight drop-shadow-sm text-balance"
        >
          <span className="block mb-1">Selamat Datang</span>
          <span className="block">Website Resmi Padukuhan Plumbungan</span>
        </motion.h1>

        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-4 text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed drop-shadow-xs"
        >
          Sumber informasi terbaru tentang pemerintahan, fasilitas, dan potensi di Padukuhan Plumbungan, Putat, Patuk, Gunungkidul.
        </motion.p>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/profil"
            className="bg-[#166534] hover:bg-[#15803D] text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm shadow-md border border-white/15"
          >
            Profil padukuhan
          </Link>
          <Link
            href="/potensi/umkm"
            className="bg-white/15 hover:bg-white/25 backdrop-blur-xs border border-white/35 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            Potensi & UMKM
          </Link>
        </motion.div>
      </div>

      {/* Bottom-Right Pengaduan Pill */}
      <Link
        href="/kontak"
        className="hidden sm:inline-flex items-center gap-2 absolute bottom-5 right-6 z-20 bg-white/95 hover:bg-white text-[#1D2B22] font-semibold text-xs px-4 py-2.5 rounded-xl shadow-md border border-[#DCE9DF] transition-colors"
      >
        <MessageSquare className="w-4 h-4 text-[#166534]" />
        <span>Pengaduan</span>
      </Link>
    </section>
  );
}
