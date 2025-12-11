import type { Metadata } from "next";
import { Noto_Serif_Devanagari, EB_Garamond } from "next/font/google";
import "./globals.css";

const notoSerifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-noto-serif-devanagari",
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "700", "900"],
  display: "swap",
});

const ebGaramond = EB_Garamond({
  variable: "--font-eb-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mahindra Sanatkada Lucknow Festival 2026 | MSLF",
  description: "Celebrating Lucknowi heritage and culture through art, music, dance, and culinary traditions. Join us for MSLF 2026: Lucknow ki Gali kooche",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${notoSerifDevanagari.variable} ${ebGaramond.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
