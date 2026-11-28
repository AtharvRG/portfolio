import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import WebGLBackground from "@/components/canvas/WebGLBackground";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { LoadProvider } from "@/context/LoadContext";
import Preloader from "@/components/ui/Preloader";
import ScrollOverlay from "@/components/ui/ScrollOverlay";
import CustomCursor from "@/components/ui/CustomCursor";
import { Analytics } from "@vercel/analytics/next";

// 1. Primary Display Font (Massive, Wide)
const oneMore = localFont({
  src: "./fonts/TbjOneMore.ttf",
  variable: "--font-one-more",
  display: "swap",
});

// 2. Secondary Font (Clean, UI, Paragraphs)
const gambio = localFont({
  src: "./fonts/GcGambioSans.ttf",
  variable: "--font-gambio",
  display: "swap",
});

// 3. Accent Font (Elegant, Italic Serifs)
const onceAfter = localFont({
  src: [
    { path: "./fonts/GconceafterRegular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/GconceafterItalic.ttf", weight: "400", style: "italic" },
  ],
  variable: "--font-once-after",
  display: "swap",
});

const agno = localFont({
  src: "./fonts/Agnotech.ttf",
  variable: "--font-agno",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://atharv.is-a-good.dev"),
  title: "AtharvRG :)",
  description: "Just a Human, trying to achieve the extraordinary",
  openGraph: {
    title: "AtharvRG :)",
    description: "Just a Human, trying to achieve the extraordinary",
    url: "https://atharv.is-a-good.dev",
    siteName: "Atharv's Portfolio",
    locale: "en_IN",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "AtharvRG :)",
    description: "Just a Human, trying to achieve the extraordinary",
    creator: "@AGachchi",
    site: "@AGachchi",
    images: ["/og-image.png"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Atharv R Gachchi",
  url: "https://atharv.is-a-good.dev",
  description:
    "I am an engineer with the craft specializing in building immersive experiences. I blend high-end aesthetic design with flawless technical execution to craft moments that leave a lasting impression.",
  sameAs: [
    "https://github.com/AtharvRG",
    "https://www.linkedin.com/in/atharvrgachchi",
    "https://x.com/AGachchi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="me" href="https://portfolios.here/atharv-r-gachchi" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      {/* Added cursor-none to hide default mouse */}
      <body className={`${gambio.className} ${oneMore.variable} ${gambio.variable} ${onceAfter.variable} ${agno.className} `}>
        <LoadProvider>
          <SmoothScroll>
            <Preloader />
            <WebGLBackground />
            <ScrollOverlay /> 
            <CustomCursor />
            <main className="relative z-10 w-full min-h-screen">
              {children}
            </main>
          </SmoothScroll>
        </LoadProvider>
        <Analytics />
      </body>
    </html>
  );
}