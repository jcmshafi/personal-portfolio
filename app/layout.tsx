import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shafiujjaman Shafi | Portfolio",
  description: "Full-Stack Software Engineer | React, Next.js, TypeScript, MERN | Portfolio",
  keywords: [
    "Shafiujjaman Shafi",
    "Full-Stack Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "MERN Stack",
    "Software Engineer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "JavaScript",
    "Portfolio"
  ],
  authors: [{ name: "Shafiujjaman Shafi" }],
  creator: "Shafiujjaman Shafi",
  publisher: "Shafiujjaman Shafi",
  openGraph: {
    title: "Shafiujjaman Shafi | Portfolio",
    description: "Full-Stack Software Engineer | React, Next.js, TypeScript, MERN | Portfolio",
    url: "https://jcmshafi.vercel.app",
    siteName: "Shafiujjaman Shafi",
    images: [
      {
        url: "https://jcmshafi.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Shafiujjaman Shafi Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shafiujjaman Shafi | Portfolio",
    description: "Full-Stack Software Engineer | React, Next.js, TypeScript, MERN | Portfolio",
    creator: "@jcmshafi",
    images: ["https://jcmshafi.vercel.app/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
