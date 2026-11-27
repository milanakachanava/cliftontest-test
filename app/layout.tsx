import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Human Operating System (Beta)",
  description: "Explore how you naturally think, act, and connect with others through 48 everyday situations and 12 original scales.",
  openGraph: {
    title: "Human Operating System (Beta)",
    description: "Answer 48 questions about everyday situations to get a personal profile across 12 original scales.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Human Operating System (Beta)",
    description: "Explore your strengths and blind spots with 48 everyday situations and 12 scales.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f2ea",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body>
    </html>
  );
}
