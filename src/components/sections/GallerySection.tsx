'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, X, ZoomIn } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { galleryData } from '@/data/gallery';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { ImageWithFallback } from '@/components/shared/ImageWithFallback';
import { FadeInUp } from '@/components/shared/MotionPrimitives';

export function GallerySection() {
  const items = galleryData.slice(0, 9);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const selectedItem = items.find((item) => item.id === lightboxId);

  return (
    <section className="section-padding bg-brand-cream">
      <div className="container-custom">
        <FadeInUp className="flex items-end justify-between mb-10">
          <SectionHeader
            label="Galeri"
            title="Galeri Foto"
            description="Dokumentasi kegiatan dan momen berharga Padukuhan Plumbungan."
            align="left"
            className="mb-0"
          />
          <Link
            href="/galeri"
            className="hidden sm:inline-flex items-center gap-1.5 text-brand-green font-medium text-sm hover:gap-3 transition-all flex-shrink-0"
          >
            Lihat semua
            <ArrowRight className="w-4 h-4" />
          </Link>
        </FadeInUp>

        <FadeInUp delay={0.1}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {items.map((item, index) => (
              <button
                type="button"
                key={item.id}
                onClick={() => setLightboxId(item.id)}
                className={`group relative overflow-hidden rounded-xl bg-gray-100 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-green ${
                  index === 0 ? 'col-span-2 row-span-2' : ''
                }`}
                style={{ height: index === 0 ? '300px' : '144px' }}
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={index === 0 ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-300" />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-brand-dark p-1.5 rounded-lg">
                  <ZoomIn className="w-3.5 h-3.5" />
                </div>
                <div className="absolute inset-0 flex items-end p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-white text-xs font-medium line-clamp-1">{item.title}</span>
                </div>
              </button>
            ))}
          </div>
        </FadeInUp>

        <div className="mt-6 text-center sm:hidden">
          <Link href="/galeri" className="inline-flex items-center gap-1.5 text-brand-green font-medium text-sm">
            Lihat galeri lengkap
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Interactive Lightbox */}
      <AnimatePresence>
        {lightboxId && selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setLightboxId(null)}
          >
            <button
              className="absolute top-4 right-4 text-white/75 hover:text-white p-2 rounded-full bg-white/10 transition-colors"
              onClick={() => setLightboxId(null)}
              aria-label="Tutup pratinjau"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-4xl max-h-[85vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full" style={{ aspectRatio: '16/10' }}>
                <ImageWithFallback
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="text-white text-center mt-4">
                <div className="font-semibold">{selectedItem.title}</div>
                <div className="text-white/65 text-sm mt-1">{selectedItem.description}</div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
