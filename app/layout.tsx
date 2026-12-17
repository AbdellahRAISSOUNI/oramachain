import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

// Using Inter as a fallback font until we add the custom fonts
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-general-sans",
});

const tight = Inter_Tight({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-tight",
});

export const metadata: Metadata = {
  title: "OramaChain | Fleet and supply chain control for northern Morocco",
  description: "OramaChain follows every truck, depot and supplier between Tanger Med and Al Hoceima, and tells your team what to change next.",
  keywords: ["OramaChain", "logistics", "fleet management", "supply chain", "Morocco", "Tanger Med"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${tight.variable}`}>
      <body className="antialiased bg-primary text-text">
        {children}
      </body>
    </html>
  );
}
