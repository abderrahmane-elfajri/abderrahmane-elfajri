import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Work & Case Studies | Abderrahmane El Fajri",
  description: "Explore my portfolio of web applications, e-commerce platforms, and custom software solutions.",
}

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
