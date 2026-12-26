import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const sans = localFont({
  variable: "--font-sans",
  display: "swap",
  src: [
    { path: "./fonts/HankenGrotesk-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/HankenGrotesk-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/HankenGrotesk-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/HankenGrotesk-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/HankenGrotesk-800.woff2", weight: "800", style: "normal" },
  ],
});

const mono = localFont({
  variable: "--font-mono",
  display: "swap",
  src: [
    { path: "./fonts/IBMPlexMono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/IBMPlexMono-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/IBMPlexMono-600.woff2", weight: "600", style: "normal" },
  ],
});

const SITE_URL = "https://trykria.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kria — Every purchase, backed by proof",
    template: "%s · Kria",
  },
  description:
    "Kria turns messy supplier quotations from PDF, Excel, email and WhatsApp into verified, comparable, decision-ready intelligence. Built for Indian manufacturing MSMEs.",
  keywords: [
    "procurement intelligence",
    "quotation comparison",
    "MSME procurement India",
    "supplier management",
    "landed cost",
    "RFQ software",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kria",
    title: "Kria — Every purchase, backed by proof",
    description:
      "The right supplier, at the right price. Every time. Procurement intelligence for Indian manufacturing MSMEs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kria — Every purchase, backed by proof",
    description:
      "Procurement intelligence for Indian manufacturing MSMEs and industrial distributors.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FBFAF8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
