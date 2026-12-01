import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/global.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SplashScreen from "@/components/layout/SplashScreen";

// The footer reads site-settings from the CMS, so every frontend route renders
// per request. Keeps the Docker image buildable without a database.
export const dynamic = "force-dynamic";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`bg-background text-foreground ${inter.variable} font-sans`}
      >
        <SplashScreen />

        <div className="page-stage">
          <Navbar />

          <main className="min-h-screen px-8">
            {children}
          </main>

          <Footer />
        </div>
      </body>
    </html>
  );
}
