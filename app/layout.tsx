import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const SITE_URL = "https://trykria.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Kria — The intelligence behind every purchase",
    template: "%s · Kria",
  },
  description:
    "Kria is a procurement intelligence platform for Indian manufacturing MSMEs and industrial distributors. Turn messy supplier quotations into verified, comparable, decision-ready intelligence.",
  keywords: [
    "procurement intelligence",
    "quotation comparison",
    "MSME procurement",
    "supplier management",
    "landed cost",
    "RFQ software India",
    "purchase order software",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Kria",
    title: "Kria — The intelligence behind every purchase",
    description:
      "Turn messy supplier quotations from PDF, Excel, email and WhatsApp into verified, comparable, decision-ready intelligence. Built for Indian manufacturing MSMEs.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kria — The intelligence behind every purchase",
    description:
      "Procurement intelligence for Indian manufacturing MSMEs and industrial distributors.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAFAF7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
