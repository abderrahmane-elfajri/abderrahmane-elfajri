import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact | Abderrahmane El Fajri",
  description: "Get in touch to discuss your project. Available for freelance web development projects.",
}

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
