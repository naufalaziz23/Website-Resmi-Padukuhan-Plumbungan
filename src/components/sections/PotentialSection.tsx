import Link from 'next/link';
import Image from 'next/image';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/shared/MotionPrimitives';

const potentials = [
  {
    title: 'Pertanian & Kelompok Tani',
    description: 'Lahan pertanian seluas 52,39 Ha dikelola bersama Kelompok Tani Ngudi Subur dengan hasil panen berkualitas.',
    href: '/potensi/umkm',
    image: '/images/umkm/pertanian-2.jpg',
    tag: 'Pertanian',
  },
  {
    title: 'Kerajinan & Ekonomi Kreatif',
    description: 'Produk kerajinan batik kayu, perabot rumah tangga, hingga suvenir khas karya warga Plumbungan.',
    href: '/potensi/umkm',
    image: '/images/umkm/kerajinan-1.jpg',
    tag: 'Kerajinan',
  },
  {
    title: 'UMKM & Budaya Lokal',
    description: 'Produk kerajinan, kuliner warga, serta pelestarian kesenian tradisi dan gotong royong.',
    href: '/potensi/umkm',
    image: '/images/umkm/bakso-1.jpg',
    tag: 'UMKM',
  },
];

export function PotentialSection() {
  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container-custom">
        <FadeInUp className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-xs font-bold uppercase tracking-widest text-[#166534] mb-2">
            Potensi Desa
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#1D2B22] mb-2">
            Kekayaan yang kami jaga bersama
          </h2>
          <p className="text-[#55665C] text-sm sm:text-base">
            Dari sawah hingga kerajinan tangan, warga Plumbungan terus berkembang bersama.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {potentials.map((item) => (
            <StaggerItem key={item.title}>
              <Link
                href={item.href}
                className="group block h-full bg-[#F8FAF5] rounded-xl overflow-hidden border border-[#E3EDE4] hover:bg-white hover:border-[#86A98D] hover:-translate-y-0.5 hover:shadow-sm transition-all duration-200"
              >
                <div className="relative h-44 overflow-hidden bg-[#EDF5EE]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block text-[11px] font-semibold text-[#166534] bg-[#DCFCE7] px-2.5 py-0.5 rounded-md mb-2.5">
                    {item.tag}
                  </span>
                  <h3 className="font-bold text-[#1D2B22] mb-1.5 group-hover:text-[#166534] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-[#55665C] text-sm leading-relaxed">{item.description}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
