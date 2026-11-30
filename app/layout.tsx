import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { AUTHOR, AUTHOR_URL, SITE } from "@/lib/site";
import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "PocketHunter",
    template: "%s · PocketHunter",
  },
  description:
    "PocketHunter is cryptocurrency forensics for Windows, Linux and Android: a USB collector device, a collector that installs nothing, and an analyzer that checks the evidence.",
  applicationName: "PocketHunter",
  authors: [{ name: AUTHOR, url: AUTHOR_URL }],
  creator: AUTHOR,
  keywords: [
    "PocketHunter",
    "cryptocurrency forensics",
    "ESP32-P4",
    "digital forensics",
    "evidence collection",
  ],
  icons: { icon: "/brand/icon.png", apple: "/brand/icon.png" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#09090b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="bg-zinc-950 font-sans text-zinc-50 antialiased">
        <ScrollProgress />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <main id="content" className="mx-auto min-h-[70vh] w-full max-w-6xl border-x border-white/10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
