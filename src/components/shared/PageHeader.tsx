import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumbs?: BreadcrumbItem[];
  rightContent?: React.ReactNode;
}

export function PageHeader({ title, description, breadcrumbs, rightContent }: PageHeaderProps) {
  return (
    <section className="relative bg-gradient-to-br from-[#EDF5EE] via-[#F2F7F3] to-[#DCE9DF]/80 border-b border-[#DCE9DF] overflow-hidden">
      {/* Subtle Dot Pattern */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.18]"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern id="pageheader-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="#86A98D" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pageheader-dots)" />
      </svg>

      <div className="relative container-custom py-10 md:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl">
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav className="flex items-center gap-1.5 text-sm mb-4" aria-label="Breadcrumb">
                <Link href="/" className="text-[#64746B] hover:text-[#166534] flex items-center gap-1 transition-colors">
                  <Home className="w-3.5 h-3.5" />
                  <span>Beranda</span>
                </Link>
                {breadcrumbs.map((item, index) => (
                  <span key={index} className="flex items-center gap-1.5">
                    <ChevronRight className="w-3.5 h-3.5 text-[#86A98D]" />
                    {item.href ? (
                      <Link href={item.href} className="text-[#64746B] hover:text-[#166534] transition-colors">
                        {item.name}
                      </Link>
                    ) : (
                      <span className="text-[#26352C] font-medium">{item.name}</span>
                    )}
                  </span>
                ))}
              </nav>
            )}

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#26352C]">{title}</h1>
            <div className="w-12 h-1 bg-[#E8A23A] rounded-full mt-3" />
            {description && (
              <p className="text-[#55665C] mt-3 text-base md:text-lg leading-relaxed">{description}</p>
            )}
          </div>

          {rightContent && <div className="flex-shrink-0">{rightContent}</div>}
        </div>
      </div>
    </section>
  );
}
