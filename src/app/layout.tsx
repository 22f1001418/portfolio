import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { GeistSerifRegular } from "geist/font/serif/regular";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/chrome/MotionProvider";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";
import { Loader } from "@/components/chrome/Loader";
import { ConsoleEasterEgg } from "@/components/chrome/ConsoleEasterEgg";
import { CricketEasterEgg } from "@/components/chrome/CricketEasterEgg";
import { CricketAmbient } from "@/components/chrome/CricketAmbient";
import { CricketBallCursor } from "@/components/chrome/CricketBallCursor";
import { ScoreboardProgress } from "@/components/chrome/ScoreboardProgress";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/siteUrl";
import "./globals.css";

// Only the live score and lab plates use it, so it does not hold up the first screen like the package version did.
const GeistPixelSquare = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-pixel/GeistPixel-Square.woff2",
  variable: "--font-geist-pixel-square",
  weight: "500",
  preload: false,
  adjustFontFallback: false,
});

const title = `${site.name} — Data Scientist & Storyteller`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.summary,
  applicationName: site.name,
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  keywords: [
    site.name,
    "Kshitij",
    "data scientist",
    "machine learning",
    "sports analytics",
    "cricket analytics",
    "IIT Madras",
    "Scaler",
    "Bengaluru",
    "portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: site.name,
    title,
    description: site.summary,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.summary,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b3a8e",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: siteUrl,
  jobTitle: "Data Scientist",
  worksFor: { "@type": "Organization", name: "Scaler" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Indian Institute of Technology, Madras" },
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  sameAs: [site.linkedin, site.github],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable} ${GeistSerifRegular.variable} ${GeistPixelSquare.variable}`}
    >
      <body className="min-h-screen bg-paper font-body text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <SmoothScroll>
        <MotionProvider>
          <CricketAmbient />
          <ConsoleEasterEgg />
          <Loader />
          <Nav />
          {children}
          <Footer />
          <CricketEasterEgg />
          <ScoreboardProgress />
          <CricketBallCursor />
        </MotionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
