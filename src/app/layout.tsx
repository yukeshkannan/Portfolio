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
  metadataBase: new URL(PORTFOLIO_CONFIG.metadata.url),
  title: {
    default: PORTFOLIO_CONFIG.metadata.title,
    template: `%s | ${PORTFOLIO_CONFIG.name}`,
  },
  description: PORTFOLIO_CONFIG.metadata.description,
  keywords: [
    "Yukesh",
    "Software Engineer",
    "MERN Stack Developer",
    "Cloud Infrastructure",
    "System Design",
    "Full Stack Engineer",
    "Next.js Developer",
    "React",
    "TypeScript",
    "Node.js",
    "Software Portfolio"
  ],
  authors: [{ name: PORTFOLIO_CONFIG.fullName, url: PORTFOLIO_CONFIG.metadata.url }],
  creator: PORTFOLIO_CONFIG.fullName,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: PORTFOLIO_CONFIG.metadata.title,
    description: PORTFOLIO_CONFIG.metadata.description,
    type: "website",
    url: PORTFOLIO_CONFIG.metadata.url,
    siteName: PORTFOLIO_CONFIG.metadata.siteName,
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PORTFOLIO_CONFIG.fullName} - ${PORTFOLIO_CONFIG.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PORTFOLIO_CONFIG.metadata.title,
    description: PORTFOLIO_CONFIG.metadata.description,
    images: ["/og-image.png"],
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
      suppressHydrationWarning
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${outfit.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-brand-bg text-brand-text-primary">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var r=document.documentElement;if(t==='light'){r.classList.remove('dark');}else{r.classList.add('dark');}}catch(e){}})();`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
