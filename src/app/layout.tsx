import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const title = "FullCourtHQ | Run your club. Paid on time.";
const description =
  "Dues, rosters, schedules, team messaging, clinics, and an ad-free app carrying your club’s brand—with court booking built in when you need it.";
const previewImage = "/brand/fullcourthq-og-logo.png";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#090818",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | FullCourtHQ",
  },
  description,
  applicationName: "FullCourtHQ",
  category: "Sports club management software",
  keywords: [
    "youth sports club software",
    "club management software",
    "team dues billing",
    "sports program registration",
    "ad-free parent coach app",
    "court scheduling",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "FullCourtHQ",
    images: [
      {
        url: previewImage,
        width: 1200,
        height: 630,
        alt: "FullCourtHQ sports facility and club operating system",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [previewImage],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
