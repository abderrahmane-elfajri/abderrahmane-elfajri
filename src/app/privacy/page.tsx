import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export const metadata = {
  title: "Privacy Policy | Abderrahmane El Fajri",
  description: "Privacy Policy for Abderrahmane El Fajri's portfolio website.",
}

export default function PrivacyPage() {
  return (
    <div className="relative pt-24">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Badge variant="primary" className="mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Privacy Policy
          </h1>
          <p className="text-text-secondary text-lg">
            Last updated: February 18, 2026
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Introduction</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              This Privacy Policy describes how your personal information is collected, used, and shared when you visit or interact with this portfolio website (the "Site").
            </p>
            <p className="text-text-secondary leading-relaxed">
              I am committed to protecting your privacy and ensuring you have a positive experience on my website.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Information I Collect</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">Personal Information</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              When you fill out the contact form on this Site, I collect the following information:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
              <li>Your name</li>
              <li>Your email address</li>
              <li>Subject of your inquiry</li>
              <li>Message content</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">Automatically Collected Information</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              When you visit the Site, certain information about your device and browsing behavior may be automatically collected, including:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited and time spent on pages</li>
              <li>Referring website</li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">How I Use Your Information</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              I use the information collected to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Respond to your inquiries and messages</li>
              <li>Improve and optimize the Site</li>
              <li>Understand how visitors use the Site</li>
              <li>Maintain the security and integrity of the Site</li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Information Sharing</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              I do not sell, trade, or rent your personal information to third parties. Your information may be shared only in the following circumstances:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li><strong>Service Providers:</strong> I may share information with third-party service providers who assist in operating the website (e.g., hosting providers, analytics services).</li>
              <li><strong>Legal Requirements:</strong> I may disclose your information if required by law or in response to valid requests by public authorities.</li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Cookies and Tracking</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              This Site may use cookies and similar tracking technologies to enhance user experience and analyze site traffic. You can control cookies through your browser settings.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Third-party services (such as Google Analytics, if implemented) may also use cookies to collect information about your use of the Site.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Data Security</h2>
            <p className="text-text-secondary leading-relaxed">
              I implement reasonable security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and I cannot guarantee absolute security.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Your Rights</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>The right to access your personal information</li>
              <li>The right to request correction of inaccurate information</li>
              <li>The right to request deletion of your information</li>
              <li>The right to object to processing of your information</li>
              <li>The right to data portability</li>
            </ul>
            <p className="text-text-secondary leading-relaxed mt-4">
              To exercise these rights, please contact me using the information provided in the Contact section.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">External Links</h2>
            <p className="text-text-secondary leading-relaxed">
              This Site may contain links to external websites (such as GitHub, LinkedIn, or certification providers). I am not responsible for the privacy practices of these external sites. I encourage you to review their privacy policies.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
            <p className="text-text-secondary leading-relaxed">
              This Site is not intended for individuals under the age of 13. I do not knowingly collect personal information from children under 13. If you believe I have collected information from a child under 13, please contact me immediately.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Changes to This Privacy Policy</h2>
            <p className="text-text-secondary leading-relaxed">
              I may update this Privacy Policy from time to time to reflect changes in practices or for other operational, legal, or regulatory reasons. The updated policy will be posted on this page with a revised "Last updated" date.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Contact Me</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or wish to exercise your rights, please contact me at:
            </p>
            <p className="text-text-secondary leading-relaxed">
              <strong>Email:</strong> <a href="mailto:abderrahmane.elfajri@gmail.com" className="text-accent-primary hover:underline">abderrahmane.elfajri@gmail.com</a>
            </p>
            <p className="text-text-secondary leading-relaxed mt-2">
              <strong>Location:</strong> Casablanca, Morocco
            </p>
          </Card>

          <div className="text-center py-8">
            <Link href="/" className="text-accent-primary hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
