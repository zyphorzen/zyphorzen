import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/layout/cursor";
import { Navbar } from "@/components/layout/navbar";
import { PageIntro } from "@/components/layout/page-intro";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { MotionProvider } from "@/components/providers/motion-provider";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Zyphorzen — Muhammad Syamsu Niam | Fullstack Developer";
const description =
  "Portfolio of Muhammad Syamsu Niam (Zyphorzen) — Fullstack Developer & Software Engineer building thoughtful digital experiences through clean code, modern technologies, and creative problem-solving.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Zyphorzen",
  },
  description,
  applicationName: "Zyphorzen",
  authors: [{ name: "Muhammad Syamsu Niam", url: "https://github.com/zyphorzen" }],
  creator: "Muhammad Syamsu Niam",
  keywords: [
    "Zyphorzen",
    "Muhammad Syamsu Niam",
    "Fullstack Developer",
    "Software Engineer",
    "Next.js",
    "TypeScript",
    "Go",
    "C++",
    "Laravel",
    "Drogon",
    "Portfolio",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Zyphorzen",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} bg-ink`}
    >
      <body className="min-h-dvh bg-ink font-sans text-fg antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <PageIntro />
        <div className="page-grain" aria-hidden="true" />
        <ScrollProgress />
        <MotionProvider>
          <Navbar />
          {children}
          <Cursor />
        </MotionProvider>
      </body>
    </html>
  );
}
