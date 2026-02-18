import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Services & Pricing | Abderrahmane El Fajri",
  description: "Professional web development services including web applications, e-commerce solutions, and custom development.",
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
