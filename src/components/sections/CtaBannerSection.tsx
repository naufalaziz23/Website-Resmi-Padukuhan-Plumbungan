import Link from 'next/link';
import { FadeInUp } from '@/components/shared/MotionPrimitives';

export function CtaBannerSection() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="container-custom">
        <FadeInUp>
          <div className="bg-[#166534] rounded-2xl px-8 py-9 md:px-12 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Ada pertanyaan atau masukan?
              </h2>
              <p className="text-white/80 text-sm sm:text-base">
                Hubungi pemerintah Padukuhan Plumbungan langsung melalui halaman kontak resmi.
              </p>
            </div>
            <Link
              href="/kontak"
              className="flex-shrink-0 inline-flex items-center justify-center bg-[#E8A23A] hover:bg-[#d6912c] text-[#1D2B22] font-bold px-6 py-3 rounded-full transition-colors text-sm"
            >
              Hubungi kami
            </Link>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
