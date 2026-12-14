import type { Metadata } from "next";
import { PageLayout } from "@/components/layout/PageLayout";
import { PageHeader } from "@/components/shared/PageHeader";
import { profileData, dukuhData } from "@/data/profile";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/shared/ContactForm";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Kontak & Aduan",
  description: "Hubungi Pemerintah Padukuhan Plumbungan untuk informasi dan pengaduan warga.",
};

export default function KontakPage() {
  return (
    <PageLayout>
      <PageHeader
        title="Kontak & Aduan"
        description="Hubungi kami untuk informasi, pertanyaan, atau pengaduan warga."
        breadcrumbs={[{ name: "Kontak" }]}
      />

      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div>
            <h2 className="text-xl font-bold text-brand-dark mb-6">Informasi Kontak</h2>
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: MapPin,
                  title: "Alamat",
                  content: `${profileData.fullName}, ${profileData.kelurahan}, ${profileData.kecamatan}, ${profileData.kabupaten}, ${profileData.provinsi} ${profileData.postalCode}`,
                },
                { icon: Phone, title: "Telepon / WhatsApp", content: dukuhData.phone },
                { icon: Mail, title: "Email", content: "padukuhanplumbungan@gmail.com" },
                { icon: InstagramIcon, title: "Instagram", content: "@kampungemasterdepan" },
              ].map((info) => {
                const Icon = info.icon;
                return (
                  <div key={info.title} className="flex gap-4 p-5 bg-brand-cream rounded-xl border border-gray-100">
                    <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-brand-dark text-sm">{info.title}</div>
                      <div className="text-brand-muted text-sm mt-0.5">{info.content}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp & Instagram CTA */}
            <div className="space-y-3">
              <a
                href={`https://wa.me/${dukuhData.phone.replace(/\D/g, "")}?text=Halo%20Pak%20Dukuh%2C%20saya%20warga%20Padukuhan%20Plumbungan%20ingin%20berkonsultasi.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat WhatsApp Kepala Padukuhan
              </a>
              <a
                href="https://www.instagram.com/kampungemasterdepan?evlk=MTR1MmNhOHRnODRsYg=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full bg-[#1C4527] hover:bg-[#166534] text-white font-semibold py-3 rounded-xl transition-colors"
              >
                <InstagramIcon className="w-5 h-5" />
                Instagram @kampungemasterdepan
              </a>
            </div>
          </div>

          {/* Aduan Form */}
          <div>
            <h2 className="text-xl font-bold text-brand-dark mb-6">Formulir Aduan / Pesan</h2>
            <div className="bg-white border border-gray-100 rounded-xl p-6">
              <p className="text-brand-muted text-sm mb-6">
                Sampaikan aspirasi, pertanyaan, atau aduan Anda melalui formulir di bawah ini. 
                Kami akan merespons dalam waktu 1–3 hari kerja.
              </p>
              <ContactForm />
              <p className="text-brand-muted text-xs mt-4 text-center">
                * Formulir ini bersifat demo. Untuk mengaktifkan pengiriman email, integrasikan dengan layanan email (Resend, EmailJS, dsb.)
              </p>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
