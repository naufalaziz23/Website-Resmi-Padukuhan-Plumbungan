import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { FadeInUp, ImageReveal } from '@/components/shared/MotionPrimitives';

const points = [
  'Pelayanan terbuka dan transparan',
  'Gotong royong dan kebersamaan warga',
  'Potensi pertanian, UMKM, dan budaya lokal',
];

export function ProfileSection() {
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Real Photo */}
          <ImageReveal className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#E3EDE4] bg-[#F4F8F4]">
              <Image
                src="/images/plumbungan/pemandangan-1.jpg"
                alt="Panorama Padukuhan Plumbungan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ImageReveal>

          {/* Right: Tentang Kami */}
          <FadeInUp delay={0.1} className="lg:col-span-6">
            <div className="text-xs font-bold uppercase tracking-widest text-[#166534] mb-2">
              Tentang Kami
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1D2B22] leading-snug mb-4">
              Padukuhan agraris dengan semangat kebersamaan
            </h2>
            <p className="text-[#55665C] leading-relaxed mb-6 text-sm sm:text-base">
              Padukuhan Plumbungan di Kalurahan Putat, Kapanewon Patuk, Gunungkidul memiliki luas 52,39 Ha.
              Warga hidup guyub rukun mengembangkan pertanian, kelembagaan desa, dan tradisi lokal.
            </p>

            <ul className="space-y-3 mb-7">
              {points.map((pt) => (
                <li key={pt} className="flex items-center gap-3 text-sm sm:text-base text-[#1D2B22] font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#16A34A] flex-shrink-0" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/profil"
              className="inline-flex items-center justify-center bg-[#166534] hover:bg-[#15803D] text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
            >
              Profil lengkap
            </Link>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
