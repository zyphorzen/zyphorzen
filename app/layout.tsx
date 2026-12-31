import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/providers/motion-provider";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Zyphorzen — Muhammad Syamsu Niam | Fullstack Developer";
const description =
  "Portfolio of Muhammad Syamsu Niam (Zyphorzen) — Fullstack Developer & Software Engineer building web platforms, backend systems, and games with curiosity and precision.";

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
  themeColor: "#f2efe7",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} bg-paper`}
    >
      <body className="min-h-dvh bg-paper font-sans text-ink antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
