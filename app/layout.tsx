import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AppProvider } from "@/src/app-context";
import Footer from "@/src/components/Footer";
import Navigation from "@/src/components/Navigation";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BukaMobil — Sewa Mobil Aman & Mudah di Indonesia",
    template: "%s · BukaMobil",
  },
  description:
    "Platform rental mobil online terpercaya. Sewa mobil lepas kunci atau dengan sopir, harga transparan, armada lengkap di seluruh Indonesia.",
  applicationName: "BukaMobil",
  keywords: [
    "sewa mobil",
    "rental mobil",
    "lepas kunci",
    "sewa mobil dengan sopir",
    "rental mobil indonesia",
  ],
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0052cc",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body
        className="min-h-screen flex flex-col bg-slate-50 text-gray-900 font-sans"
        style={{ colorScheme: "light" }}
      >
        <AppProvider>
          <Navigation />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </AppProvider>
      </body>
    </html>
  );
}
