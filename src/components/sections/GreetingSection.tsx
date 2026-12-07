import Link from 'next/link';
import { Quote, ArrowRight, User } from 'lucide-react';
import { dukuhData } from '@/data/profile';
import { FadeInUp } from '@/components/shared/MotionPrimitives';

export function GreetingSection() {
  return (
    <section className="section-padding bg-[#F8FAF5] border-y border-[#DCE9DF]">
      <div className="container-custom">
        <FadeInUp className="max-w-5xl mx-auto">
          <div className="bg-white rounded-2xl border border-[#DCE9DF] overflow-hidden shadow-xs">
            <div className="h-1 bg-gradient-to-r from-[#166534] via-[#15803D] to-[#E8A23A]" />
            <div className="p-6 sm:p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-8">
              {/* Modest Portrait Frame (Placeholder until real photo of Pak Dukuh is added) */}
              <div className="flex-shrink-0 flex md:flex-col items-center gap-4 md:text-center">
                <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-[#EDF5EE] border-2 border-[#DCE9DF] flex items-center justify-center text-[#166534]">
                  <User className="w-11 h-11 opacity-75" />
                </div>
                <div>
                  <div className="font-bold text-[#26352C] text-base">{dukuhData.name}</div>
                  <div className="text-[#166534] text-xs font-semibold uppercase tracking-wider mt-0.5">
                    {dukuhData.position}
                  </div>
                  <div className="text-[#64746B] text-[11px] mt-0.5">
                    Kalurahan Putat, Patuk
                  </div>
                </div>
              </div>

              {/* Concise Upright Greeting Text */}
              <div className="flex-1 md:border-l md:border-[#DCE9DF] md:pl-8">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#166534] mb-2">
                  <Quote className="w-4 h-4 text-[#E8A23A]" />
                  <span>Sambutan Kepala Padukuhan</span>
                </div>

                <p className="text-[#26352C] leading-relaxed text-sm md:text-base mb-4">
                  Selamat datang di portal informasi resmi Padukuhan Plumbungan. Melalui media ini, kami berkomitmen menghadirkan keterbukaan data monografi serta mempermudah akses layanan administrasi bagi seluruh warga. Mari kita terus jaga semangat guyub rukun demi Plumbungan yang semakin maju dan sejahtera.
                </p>

                <Link
                  href="/profil"
                  className="inline-flex items-center gap-1.5 text-[#166534] hover:text-[#15803D] text-sm font-semibold"
                >
                  Baca profil & struktur pemerintahan
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
