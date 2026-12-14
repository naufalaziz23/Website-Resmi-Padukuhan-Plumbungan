'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface NavItem {
  name: string;
  href: string;
  children?: { name: string; href: string }[];
}

const navigation: NavItem[] = [
  { name: 'Beranda', href: '/' },
  { name: 'Profil', href: '/profil' },
  { name: 'Fasilitas', href: '/fasilitas' },
  { name: 'Potensi', href: '/potensi/umkm' },
  { name: 'Galeri', href: '/galeri' },
  { name: 'Lokasi', href: '/lokasi' },
  { name: 'Kontak', href: '/kontak' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileMenu, setOpenMobileMenu] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const isActive = (item: (typeof navigation)[number]) => {
    if (item.href === '/') return pathname === '/';
    return pathname.startsWith(item.href);
  };

  const isTransparent = pathname === '/' && !scrolled && !isOpen;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isTransparent
          ? 'bg-gradient-to-b from-black/50 to-transparent border-b border-transparent'
          : 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#DCE9DF]'
      )}
    >
      {/* Main navbar */}
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 shadow-xs border border-white/25"
            >
              <Image
                src="/images/plumbungan/Logo Padukuhan Plumbungan.png"
                alt="Logo Padukuhan Plumbungan"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </motion.div>
            <div className="leading-tight">
              <div
                className={cn(
                  'font-bold text-sm leading-none transition-colors',
                  isTransparent
                    ? 'text-white group-hover:text-green-200'
                    : 'text-brand-dark group-hover:text-brand-green'
                )}
              >
                Padukuhan Plumbungan
              </div>
              <div
                className={cn(
                  'text-xs mt-0.5 transition-colors',
                  isTransparent ? 'text-white/80' : 'text-brand-muted'
                )}
              >
                Putat, Patuk, Gunungkidul
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => {
              const active = isActive(item);
              return (
                <div key={item.name} className="relative">
                  {item.children ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setOpenDropdown(item.name)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      <button
                        className={cn(
                          'relative flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                          isTransparent
                            ? active
                              ? 'text-white'
                              : 'text-white/90 hover:text-white'
                            : active
                              ? 'text-brand-green'
                              : 'text-brand-dark hover:text-brand-green'
                        )}
                      >
                        {item.name}
                        <ChevronDown
                          className={cn(
                            'w-3.5 h-3.5 transition-transform duration-200',
                            openDropdown === item.name && 'rotate-180'
                          )}
                        />
                        {active && (
                          <motion.span
                            layoutId="navbar-active-underline"
                            className={cn(
                              'absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full',
                              isTransparent ? 'bg-white' : 'bg-brand-green'
                            )}
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          />
                        )}
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.name && (
                          <motion.div
                            initial={{ opacity: 0, y: 6, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 4, scale: 0.98 }}
                            transition={{ duration: 0.16, ease: 'easeOut' }}
                            className="absolute top-full left-0 mt-1 w-52 bg-white rounded-xl shadow-lg border border-gray-100 py-1.5 z-50"
                          >
                            {item.children.map((child) => {
                              const childActive = pathname === child.href;
                              return (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={cn(
                                    'block px-4 py-2.5 text-sm transition-colors',
                                    childActive
                                      ? 'text-brand-green bg-brand-green-light font-medium'
                                      : 'text-brand-dark hover:text-brand-green hover:bg-gray-50'
                                  )}
                                >
                                  {child.name}
                                </Link>
                              );
                            })}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'relative block px-3 py-2 rounded-md text-sm font-medium transition-colors',
                        isTransparent
                          ? active
                            ? 'text-white'
                            : 'text-white/90 hover:text-white'
                          : active
                            ? 'text-brand-green'
                            : 'text-brand-dark hover:text-brand-green'
                      )}
                    >
                      {item.name}
                      {active && (
                        <motion.span
                          layoutId="navbar-active-underline"
                          className={cn(
                            'absolute bottom-0.5 left-3 right-3 h-[2px] rounded-full',
                            isTransparent ? 'bg-white' : 'bg-brand-green'
                          )}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'lg:hidden p-2 rounded-md transition-colors',
              isTransparent
                ? 'text-white hover:bg-white/15'
                : 'text-brand-dark hover:text-brand-green hover:bg-gray-50'
            )}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              className="lg:hidden border-t border-gray-100 overflow-hidden"
            >
              <div className="pb-4 max-h-[75vh] overflow-y-auto">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.children ? (
                      <>
                        <button
                          onClick={() =>
                            setOpenMobileMenu(openMobileMenu === item.name ? null : item.name)
                          }
                          className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-brand-dark hover:text-brand-green"
                        >
                          {item.name}
                          <ChevronDown
                            className={cn(
                              'w-4 h-4 transition-transform duration-200',
                              openMobileMenu === item.name && 'rotate-180'
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {openMobileMenu === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18 }}
                              className="pl-6 pb-2 border-l-2 border-brand-green-light ml-4 overflow-hidden"
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  className={cn(
                                    'block px-4 py-2.5 text-sm',
                                    pathname === child.href
                                      ? 'text-brand-green font-medium'
                                      : 'text-brand-muted'
                                  )}
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          'block px-4 py-3 text-sm font-medium',
                          isActive(item) ? 'text-brand-green' : 'text-brand-dark'
                        )}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
