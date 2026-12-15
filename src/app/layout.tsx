import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/shared/MotionPrimitives";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://website-resmi-padukuhan-plumbungan.vercel.app"),
  icons: {
    icon: "/images/plumbungan/Logo Padukuhan Plumbungan.png",
  },
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Portal Informasi Padukuhan Plumbungan | Putat, Patuk, Gunungkidul",
    template: "%s | Padukuhan Plumbungan",
  },
  description:
    "Portal informasi resmi Padukuhan Plumbungan, Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta. Menyajikan profil padukuhan, fasilitas umum, potensi UMKM, galeri, peta lokasi, dan kontak resmi.",
  keywords: [
    "Padukuhan Plumbungan",
    "Putat",
    "Patuk",
    "Gunungkidul",
    "Yogyakarta",
    "portal informasi padukuhan",
    "UMKM Plumbungan",
    "Kampung Emas Plumbungan",
  ],
  authors: [{ name: "Pemerintah Padukuhan Plumbungan" }],
  creator: "Padukuhan Plumbungan",
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Padukuhan Plumbungan",
    title: "Portal Informasi Padukuhan Plumbungan",
    description:
      "Portal informasi resmi Padukuhan Plumbungan, Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={plusJakartaSans.variable}>
      <body className={`${plusJakartaSans.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Padukuhan Plumbungan",
                alternateName: "Portal Informasi Padukuhan Plumbungan",
                url: "https://website-resmi-padukuhan-plumbungan.vercel.app/",
              },
              {
                "@context": "https://schema.org",
                "@type": "GovernmentOrganization",
                name: "Padukuhan Plumbungan",
                description:
                  "Portal informasi resmi Padukuhan Plumbungan, Kalurahan Putat, Kapanewon Patuk, Kabupaten Gunungkidul, Daerah Istimewa Yogyakarta.",
                url: "https://website-resmi-padukuhan-plumbungan.vercel.app/",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Padukuhan Plumbungan, Kalurahan Putat",
                  addressLocality: "Kapanewon Patuk",
                  addressRegion: "Daerah Istimewa Yogyakarta",
                  postalCode: "55862",
                  addressCountry: "ID",
                },
              },
            ]),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
