import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Abderrahmane El Fajri | Full-Stack Developer",
  description: "Full-Stack Developer building scalable, high-performance web applications. Specialized in React, Next.js, PHP, Laravel, and modern web technologies. Based in Casablanca, Morocco.",
  keywords: [
    "Full-Stack Developer",
    "Web Developer",
    "React Developer",
    "Next.js",
    "PHP Developer",
    "Laravel",
    "MongoDB",
    "MySQL",
    "Freelance Developer Morocco",
    "Casablanca Developer",
  ],
  authors: [{ name: "Abderrahmane El Fajri" }],
  creator: "Abderrahmane El Fajri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourDomain.com",
    title: "Abderrahmane El Fajri | Full-Stack Developer",
    description: "Full-Stack Developer building scalable, high-performance web applications.",
    siteName: "Abderrahmane El Fajri Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abderrahmane El Fajri | Full-Stack Developer",
    description: "Full-Stack Developer building scalable, high-performance web applications.",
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
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
