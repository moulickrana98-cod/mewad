import type { Metadata, Viewport } from "next";
import { Baloo_Bhai_2, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const display = Baloo_Bhai_2({ subsets: ["latin", "gujarati"], weight: ["600", "700", "800"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Best Butter Dabeli in Navrangpura, Ahmedabad`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Mewad Dabeli", "butter dabeli Ahmedabad", "dabeli Navrangpura", "vadapav Ahmedabad",
    "street food Ahmedabad", "Commerce Six Road snacks", "hot dog Ahmedabad", "Kutchi dabeli",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Navrangpura, Ahmedabad`,
    description: site.description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#b3261e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
