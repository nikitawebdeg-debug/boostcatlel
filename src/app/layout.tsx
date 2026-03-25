import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boost Cartel — Secure VPN Service",
  description: "Premium VPN subscription service. Protect your internet with Boost Cartel. Ultra-fast, secure, and anonymous browsing starting from 30₽/month.",
  keywords: ["VPN", "secure", "privacy", "internet", "boost cartel", "vpn subscription"],
  authors: [{ name: "Boost Cartel" }],
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Boost Cartel — Secure VPN Service",
    description: "Premium VPN subscription service. Protect your internet with Boost Cartel.",
    siteName: "Boost Cartel",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050510",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-dvh bg-[#050510] text-white antialiased overflow-x-hidden">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
