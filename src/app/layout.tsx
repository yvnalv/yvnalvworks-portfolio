import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "../styles/global.css";
import Footer from"../components/layout/Footer";

import Navbar from "@/components/layout/Navbar"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "yvnalvworks",
  description: "Help people to make the right data-driven decision",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`bg-zinc-950 ${inter.variable} font-sans`}
      >
        <Navbar />

        <main className="min-h-screen px-8">
            {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
