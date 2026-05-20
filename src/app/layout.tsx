import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata: Metadata = {
  title: {
    default: "Pabrik Tangki - Spesialis Karoseri Mobil Tangki",
    template: "%s | Pabrik Tangki",
  },
  description: "Karoseri Tangki Terpercaya untuk Kualitas Terbaik. Dipercaya oleh perusahaan dan instansi pemerintah di seluruh Indonesia.",
  openGraph: {
    title: "Pabrik Tangki - Spesialis Karoseri Mobil Tangki",
    description: "Karoseri Tangki Terpercaya untuk Kualitas Terbaik.",
    url: "https://pabriktangki.com",
    siteName: "Pabrik Tangki",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pabrik Tangki",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
