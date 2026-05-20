import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";

import LiquidGlassFilter from "@/components/LiquidGlassFilter";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CursorFollower from "@/components/CursorFollower";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://anugrahmv.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anugrah M V — Full Stack Engineer",
    template: "%s · Anugrah M V",
  },
  description:
    "Full Stack Engineer building AI-powered, cloud-native systems. React, Next.js, FastAPI, AWS, Docker. Associate Full Stack Engineer @ Snapshare AI.",
  keywords: [
    "Anugrah M V",
    "Full Stack Engineer",
    "React",
    "Next.js",
    "FastAPI",
    "AWS",
    "Docker",
    "AI",
    "Snapshare AI",
    "Kerala",
    "India",
  ],
  authors: [{ name: "Anugrah M V" }],
  creator: "Anugrah M V",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Anugrah M V — Full Stack Engineer",
    description:
      "I build AI-powered, cloud-native systems. Currently @ Snapshare AI.",
    siteName: "Anugrah M V",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anugrah M V — Full Stack Engineer",
    description:
      "I build AI-powered, cloud-native systems. Currently @ Snapshare AI.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#fafafa",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Anugrah M V",
  url: siteUrl,
  jobTitle: "Associate Full Stack Engineer",
  worksFor: { "@type": "Organization", name: "Snapshare AI" },
  email: "mailto:amvanugrah@gmail.com",
  sameAs: [
    "https://github.com/Anugrxh",
    "https://www.linkedin.com/in/anugrah-m-v-187203271/",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Kannur University",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${serif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-bg-primary text-text-primary">
        <LiquidGlassFilter />
        <CursorFollower />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
