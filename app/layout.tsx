import type { Metadata } from "next";
import Script from "next/script";
import { Instrument_Serif } from "next/font/google";
import localFont from "next/font/local";
import MetaPixel from "@/components/MetaPixel";
import Clarity from "@/components/Clarity";
import { BRAND } from "@/lib/brand";
import "./globals.css";

// Century Gothic — fichiers fournis par le client, auto-hébergés depuis
// public/fonts/century-gothic (voir aussi app/globals.css, bloc @theme).
const centuryGothic = localFont({
  src: [
    { path: "../public/fonts/century-gothic/SansSerifFLF-Regular.otf", weight: "400", style: "normal" },
    { path: "../public/fonts/century-gothic/SansSerifFLF-Italic.otf", weight: "400", style: "italic" },
    { path: "../public/fonts/century-gothic/SansSerifFLF-Demibold.otf", weight: "500", style: "normal" },
    { path: "../public/fonts/century-gothic/SansSerifFLF-Demibold.otf", weight: "600", style: "normal" },
    { path: "../public/fonts/century-gothic/SansSerifFLF-Bold.otf", weight: "700", style: "normal" },
    { path: "../public/fonts/century-gothic/SansSerifFLF-BoldItalic.otf", weight: "700", style: "italic" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});

// Gotham — fichiers fournis par le client, auto-hébergés depuis
// public/fonts/gotham (voir aussi app/globals.css, bloc @theme).
const gotham = localFont({
  src: [
    { path: "../public/fonts/gotham/Gotham-Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/gotham/Gotham-Black.ttf", weight: "800", style: "normal" },
    { path: "../public/fonts/gotham/Gotham-Ultra.ttf", weight: "900", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND.teamName} — ¿Es el momento adecuado para vender?`,
  description: `Una evaluación personalizada, impulsada por inteligencia artificial, para saber si es un buen momento para vender su propiedad en ${BRAND.region}.`,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://exemple.vercel.app"),
  openGraph: {
    title: "¿Es el momento adecuado para vender su propiedad?",
    description: `Evaluación personalizada — ${BRAND.teamName}, RE/MAX Platine, servicios inmobiliarios en ${BRAND.region}.`,
    locale: "es_LA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${centuryGothic.variable} ${instrumentSerif.variable} ${gotham.variable}`}>
      <body className="min-h-screen antialiased">
        <MetaPixel />
        <Clarity />
        {children}
        <footer style={{ textAlign: 'center', padding: '12px 16px', fontSize: '11px', opacity: 0.5 }}>
          <a href="https://sunafilmsmedia.com" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>
            Conçu par Suna Films Media
          </a>
        </footer>
        <Script
          src="https://clarity-scanner.vercel.app/tracker.js"
          data-project={process.env.NEXT_PUBLIC_CLARITY_SCANNER_PROJECT ?? BRAND.slug}
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
