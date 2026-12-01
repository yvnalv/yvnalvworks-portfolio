import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/styles/global.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SplashScreen from "@/components/layout/SplashScreen";
import { getSiteSettings } from "@/lib/settings";

// The footer and navbar read site-settings from the CMS, so every frontend route
// renders per request. Keeps the Docker image buildable without a database.
export const dynamic = "force-dynamic";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  // Relative image paths from the CMS are resolved against this. Without it
  // Next falls back to http://localhost:3000 and social previews break.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000",
  ),
  title: "yvnalvworks",
  description: "Help people to make the right data-driven decision",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { hero, contactEmail } = await getSiteSettings();

  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-canvas text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
        >
          Skip to main content
        </a>

        <SplashScreen />

        <div className="page-stage">
          <Navbar
            profileImage={hero.profileImage}
            brandAlt={hero.name}
            contactEmail={contactEmail}
          />

          <main id="main-content" className="min-h-screen">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
