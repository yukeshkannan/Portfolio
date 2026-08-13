import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_CONFIG } from "@/data/portfolioConfig";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: PORTFOLIO_CONFIG.metadata.title,
  description: PORTFOLIO_CONFIG.metadata.description,
  openGraph: {
    title: PORTFOLIO_CONFIG.metadata.title,
    description: PORTFOLIO_CONFIG.metadata.description,
    type: "website",
    url: PORTFOLIO_CONFIG.metadata.url,
    siteName: PORTFOLIO_CONFIG.metadata.siteName,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-text-primary">
        {children}
      </body>
    </html>
  );
}
