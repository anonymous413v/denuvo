import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import MobileCTA from "@/app/components/ui/MobileCTA";

export const metadata: Metadata = {
  metadataBase: new URL("https://denura.in"),
  title: {
    default: "Denura Technologies — Restaurant Billing & Management Software",
    template: "%s | Denura Technologies",
  },
  description:
    "Manage billing, orders, inventory, and customer experience from one powerful platform. Built for restaurants, cafes, food courts, and cloud kitchens in India.",
  keywords: [
    "restaurant billing software",
    "POS system India",
    "restaurant management software",
    "GST billing restaurant",
    "cloud kitchen software",
    "cafe billing system",
    "food court management",
    "Denura Technologies",
    "restaurant POS Hyderabad",
  ],
  authors: [{ name: "Denura Technologies" }],
  creator: "Denura Technologies",
  publisher: "Denura Technologies",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://denura.in",
    siteName: "Denura Technologies",
    title: "Denura Technologies — Restaurant Billing Made Simple",
    description:
      "Modern billing and restaurant management software for restaurants, cafes, food courts, and cloud kitchens.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Denura Technologies — Restaurant Billing Software",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Denura Technologies — Restaurant Billing Made Simple",
    description:
      "Modern billing and restaurant management software for restaurants, cafes, food courts, and cloud kitchens.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <MobileCTA />
      </body>
    </html>
  );
}
