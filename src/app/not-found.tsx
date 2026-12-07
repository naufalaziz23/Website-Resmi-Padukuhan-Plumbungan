import Link from "next/link";
import { PageLayout } from "@/components/layout/PageLayout";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <PageLayout>
      <div className="container-custom py-24 md:py-32 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-brand-green-light text-brand-green font-bold text-2xl mb-6">
          404
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-brand-dark mb-3">
          Halaman Tidak Ditemukan
        </h1>
        <p className="text-brand-muted max-w-md mx-auto mb-8 text-sm md:text-base">
          Maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-secondary text-white font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            <Home className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/profil"
            className="inline-flex items-center justify-center gap-2 bg-brand-cream hover:bg-gray-100 text-brand-dark font-semibold px-6 py-3 rounded-lg transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Profil Padukuhan
          </Link>
        </div>
      </div>
    </PageLayout>
  );
}
