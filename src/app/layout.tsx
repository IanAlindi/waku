import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = "WAKU · Instruments for play";
const description =
  "Headphones, keyboards, mice and controllers in aluminum, knit and glass. Step into five rooms and try them.";
const ogAlt = "WAKU: Instruments for play. Sora headphones in front of a solid sky-blue circle.";

export const metadata: Metadata = {
  metadataBase: new URL("https://waku-ten.vercel.app"),
  title: "WAKU",
  description:
    "WAKU makes headphones, keyboards, mice and controllers. Five of them have a room of their own. Step inside and try them.",
  authors: [{ name: "Ian Fedrick Alindi" }],
  creator: "Ian Fedrick Alindi",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "WAKU",
    title,
    description,
    url: "/",
    images: [{ url: "/assets/og-card.jpg", width: 1200, height: 630, alt: ogAlt, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [{ url: "/assets/og-card.jpg", alt: ogAlt }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f3f3f1",
  colorScheme: "light",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
