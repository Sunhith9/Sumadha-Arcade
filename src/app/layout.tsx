import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import LoadingScreen from "@/components/layout/LoadingScreen";
import FloatingSidebar from "@/components/ui/FloatingSidebar";

export const viewport: Viewport = {
  themeColor: "#0D1B2A",
};

export const metadata: Metadata = {
  title: {
    default: "Sumadha Arcade | Building Excellence, Creating Tomorrow",
    template: "%s | Sumadha Arcade",
  },
  description:
    "Sumadha Arcade delivers exceptional construction solutions with quality craftsmanship, innovative engineering, and unwavering commitment to client satisfaction. Premium construction company in Hyderabad.",
  keywords: [
    "construction company Hyderabad",
    "residential construction",
    "commercial construction",
    "infrastructure development",
    "Sumadha Arcade",
    "building contractors",
    "architecture design",
  ],
  openGraph: {
    title: "Sumadha Arcade | Building Excellence, Creating Tomorrow",
    description:
      "Premium construction and infrastructure company delivering quality craftsmanship across Hyderabad.",
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;0,900;1,400;1,700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <LoadingScreen />
        <Navbar />
        <main style={{ paddingTop: "120px" }}>{children}</main>
        <Footer />
        <WhatsAppButton />
        <FloatingSidebar />
      </body>
    </html>
  );
}
