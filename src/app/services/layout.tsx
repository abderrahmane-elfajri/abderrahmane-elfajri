import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services & Expertise",
  description: "Web development, social media, Meta Ads and Canva design services.",
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
