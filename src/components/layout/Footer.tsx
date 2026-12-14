import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const quickLinks = [
  { name: 'Beranda', href: '/' },
  { name: 'Profil Padukuhan', href: '/profil' },
  { name: 'Fasilitas', href: '/fasilitas' },
  { name: 'Galeri', href: '/galeri' },
  { name: 'Maps Lokasi', href: '/lokasi' },
  { name: 'Kontak', href: '/kontak' },
];

const infoLinks = [
  { name: 'Profil Padukuhan', href: '/profil' },
  { name: 'UMKM & Potensi', href: '/potensi/umkm' },
];

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border border-white/20">
                <Image
                  src="/images/plumbungan/Logo Padukuhan Plumbungan.png"
                  alt="Logo Padukuhan Plumbungan"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-bold text-white">Padukuhan Plumbungan</div>
                <div className="text-gray-400 text-xs">Portal Informasi Resmi</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Portal informasi resmi Padukuhan Plumbungan, Kalurahan Putat, Kapanewon Patuk,
              Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta.
            </p>
            {/* Social Media */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/kampungemasterdepan?evlk=MTR1MmNhOHRnODRsYg=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 hover:bg-brand-green text-white transition-colors text-xs font-medium"
                aria-label="Instagram Kampung Emas Terdepan"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>@kampungemasterdepan</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Menu Utama</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Informasi</h3>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white text-sm transition-colors inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Kontak</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-green mt-0.5 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Padukuhan Plumbungan, Kalurahan Putat,<br />
                  Kapanewon Patuk, Kabupaten Gunungkidul,<br />
                  D.I. Yogyakarta 55862
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-green flex-shrink-0" />
                {/* [GANTI] Nomor telepon asli Dukuh */}
                <a href="tel:+6281995003030" className="text-gray-400 hover:text-white text-sm transition-colors">
                  +62 819-9500-3030
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-green flex-shrink-0" />
                {/* [GANTI] Email resmi padukuhan */}
                <a href="mailto:padukuhanplumbungan@gmail.com" className="text-gray-400 hover:text-white text-sm transition-colors">
                  padukuhanplumbungan@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Padukuhan Plumbungan. Hak Cipta Dilindungi.
          </p>
          <p className="text-gray-500 text-xs text-center">
            Portal Informasi Resmi Padukuhan Plumbungan, Putat, Patuk, Gunungkidul, D.I. Yogyakarta
          </p>
        </div>
      </div>
    </footer>
  );
}
