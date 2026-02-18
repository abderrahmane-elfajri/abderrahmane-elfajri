import Link from "next/link"
import { Github, Linkedin, Mail, MapPin } from "lucide-react"

const footerLinks = {
  navigation: [
    { name: "Home", href: "/" },
    { name: "Work", href: "/work" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ],
  social: [
    { name: "GitHub", href: "https://github.com/abderrahmane-elfajri", icon: Github },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/abderrahmane-el-fajri/", icon: Linkedin },
    { name: "Email", href: "mailto:abderrahmanelfajri@gmail.com", icon: Mail },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="text-2xl font-bold">
              <span className="gradient-text">Abderrahmane El Fajri</span>
            </Link>
            <p className="mt-4 text-text-secondary max-w-md">
              Full-Stack Developer building scalable, high-performance web applications 
              for startups and growing businesses.
            </p>
            <div className="mt-4 flex items-center gap-2 text-text-tertiary text-sm">
              <MapPin size={16} />
              <span>Casablanca, Morocco</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Navigation</h3>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-text-secondary hover:text-text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">Connect</h3>
            <ul className="space-y-3">
              {footerLinks.social.map((link) => {
                const Icon = link.icon
                return (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors text-sm"
                    >
                      <Icon size={16} />
                      <span>{link.name}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-tertiary text-sm">
              © {new Date().getFullYear()} Abderrahmane El Fajri. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link
                href="/privacy"
                className="text-text-tertiary hover:text-text-primary text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-text-tertiary hover:text-text-primary text-sm transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
