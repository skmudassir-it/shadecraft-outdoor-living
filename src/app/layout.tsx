import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const SITE_URL = "https://shadecraft-outdoor-living.amsitservices.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "ShadeCraft Outdoor Living — Custom Awnings, Pergolas and Patio Covers",
    template: "%s | ShadeCraft Outdoor Living",
  },
  description:
    "Award-winning awning and pergola design-build company. Custom awnings, retractable shades, timber pergolas and patio covers — designed, built and installed by one in-house team.",
  keywords: [
    "custom awnings",
    "retractable awnings",
    "pergola design build",
    "patio covers",
    "motorized shade systems",
    "outdoor living",
    "ShadeCraft",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "ShadeCraft Outdoor Living",
    images: ["/images/og.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShadeCraft Outdoor Living — Awnings and Pergola Design-Build",
    description:
      "Custom awnings, retractable shades, timber pergolas and patio covers — designed, built and installed by one in-house team.",
    images: ["/images/og.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="relative flex min-h-screen flex-col font-sans">
        <Navbar />
        <main className="flex-1 pt-24">{children}</main>
        <Footer />
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}
