import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About | Abderrahmane El Fajri",
  description: "Learn more about Abderrahmane El Fajri, a full-stack developer from Casablanca, Morocco specializing in scalable web applications.",
}

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
