import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "@/styles/global.css";
import BackgroundAtmosphere from "@/components/layout/BackgroundAtmosphere";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SplashScreen from "@/components/layout/SplashScreen";

// The footer reads site-settings from the CMS, so every frontend route renders
// per request. Keeps the Docker image buildable without a database.
export const dynamic = "force-dynamic";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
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
    <html
      lang="en"
      className={`dark ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="relative bg-background text-foreground font-sans antialiased">
        <SplashScreen />
        <BackgroundAtmosphere />

        <div className="page-stage relative z-10">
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
