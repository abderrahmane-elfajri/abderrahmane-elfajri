import type { Metadata } from "next";
import { Manrope, Instrument_Serif } from "next/font/google";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import "./globals.css";
import "./enhancements.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], variable: "--font-serif", weight: "400", display: "swap" });
const url = "https://abderrahmane-elfajri.vercel.app";
export const metadata: Metadata = {
  metadataBase: new URL(url), title: { default: "Abderrahmane El Fajri — Full-Stack Developer & Digital Growth Specialist", template: "%s | Abderrahmane El Fajri" },
  description: "Casablanca-based full-stack developer and digital growth specialist building business websites, web applications, landing pages and connected marketing systems.",
  alternates: { canonical: "/" }, openGraph: { type: "website", url, title: "Abderrahmane El Fajri — Build & Grow", description: "Full-stack web development, social media strategy, Meta Ads and Canva content design in Casablanca.", siteName: "Abderrahmane El Fajri", images: [{ url: "/opengraph-image", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: "Abderrahmane El Fajri — Build & Grow", description: "Full-stack developer and digital growth specialist in Casablanca.", images: ["/opengraph-image"] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = { "@context": "https://schema.org", "@type": "Person", name: "Abderrahmane El Fajri", url, jobTitle: "Full-Stack Web Developer & Digital Growth Specialist", address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" }, sameAs: ["https://github.com/abderrahmane-elfajri", "https://www.linkedin.com/in/abderrahmane-el-fajri/"] };
  return <html lang="en" className={`${manrope.variable} ${serif.variable}`}><body><a className="skip-link" href="#main-content">Skip to content</a><Navigation/><main id="main-content">{children}</main><Footer/><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}/></body></html>;
}
