import type { Metadata, Viewport } from "next";
import "./globals.css";
import { STUDIO } from "@/data/showcase";

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO.domain),
  title: {
    default: "6digits Studio | Vertical Product Ads for Philippine D2C Brands",
    template: "%s | 6digits Studio",
  },
  description:
    "9:16 vertical product commercials and UGC B-roll for TikTok Shop, Shopee Mall, Lazada, and Meta Ads. Built from 5 phone photos in 3-4 business days.",
  openGraph: {
    type: "website",
    url: STUDIO.domain,
    siteName: STUDIO.name,
    title: "6digits Studio | Vertical Product Ads for Philippine D2C Brands",
    description:
      "5-15s vertical product commercials with commercial-safe English and Taglish voiceovers, Foley sound design, and A/B opening hooks.",
    images: [
      {
        url: "/media/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "6digits Studio vertical product ads for Philippine D2C brands",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "6digits Studio | Vertical Product Ads for Philippine D2C Brands",
    description:
      "9:16 vertical product commercials for TikTok Shop, Shopee Mall, Lazada, and Meta Ads.",
    images: ["/media/og-default.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
