import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

export const metadata = {
  title: "Terms & Conditions | Abderrahmane El Fajri",
  description: "Terms and Conditions for using Abderrahmane El Fajri's portfolio website.",
}

export default function TermsPage() {
  return (
    <div className="relative pt-24">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <Badge variant="primary" className="mb-4">Legal</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Terms &amp; Conditions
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
            <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              By accessing or using this portfolio website (the "Site"), you agree to be bound by these Terms and Conditions ("Terms"). If you do not agree to these Terms, please do not use the Site.
            </p>
            <p className="text-text-secondary leading-relaxed">
              These Terms apply to all visitors, users, and others who access or use the Site.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Use of the Site</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">Permitted Use</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              You may use this Site for lawful purposes only. You agree not to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2 mb-6">
              <li>Use the Site in any way that violates any applicable law or regulation</li>
              <li>Attempt to gain unauthorized access to any part of the Site</li>
              <li>Introduce any viruses, malware, or other harmful code</li>
              <li>Interfere with or disrupt the Site or servers connected to it</li>
              <li>Use automated systems (bots, scrapers) without permission</li>
              <li>Impersonate any person or entity</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3">User Account</h3>
            <p className="text-text-secondary leading-relaxed">
              This Site does not currently require user registration. If features requiring accounts are added in the future, you will be responsible for maintaining the confidentiality of your account credentials.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
            
            <h3 className="text-xl font-semibold mb-3 mt-6">Site Content</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              All content on this Site, including but not limited to text, graphics, logos, images, code, and design, is the property of Abderrahmane El Fajri or its content suppliers and is protected by copyright, trademark, and other intellectual property laws.
            </p>

            <h3 className="text-xl font-semibold mb-3">Limited License</h3>
            <p className="text-text-secondary leading-relaxed mb-4">
              You are granted a limited, non-exclusive, non-transferable license to access and use the Site for personal, non-commercial purposes. You may not:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Reproduce, distribute, or publicly display Site content without permission</li>
              <li>Modify or create derivative works based on Site content</li>
              <li>Use Site content for commercial purposes without authorization</li>
              <li>Remove any copyright or proprietary notices</li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Portfolio and Project Information</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              The projects and case studies displayed on this Site are provided for informational purposes to showcase my skills and experience. Project details, metrics, and results are presented to the best of my knowledge and may be approximations.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Client names and sensitive information have been modified or anonymized where necessary to protect confidentiality.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">External Links</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              This Site may contain links to third-party websites or resources (including GitHub, LinkedIn, certification providers, and live project demos). These links are provided for your convenience only.
            </p>
            <p className="text-text-secondary leading-relaxed">
              I have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites. You acknowledge and agree that I shall not be liable for any damage or loss caused by your use of any third-party websites.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Disclaimer of Warranties</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              The Site is provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, either express or implied, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2 mb-4">
              <li>Accuracy, reliability, or completeness of information</li>
              <li>Uninterrupted or error-free operation</li>
              <li>Freedom from viruses or harmful components</li>
              <li>Suitability for any particular purpose</li>
            </ul>
            <p className="text-text-secondary leading-relaxed">
              I do not warrant that the Site will meet your requirements or that any errors will be corrected.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              To the fullest extent permitted by law, I shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2 mb-4">
              <li>Loss of profits, data, or business opportunities</li>
              <li>Damages resulting from use or inability to use the Site</li>
              <li>Damages arising from reliance on information provided</li>
              <li>Any other damages arising out of your use of the Site</li>
            </ul>
            <p className="text-text-secondary leading-relaxed">
              This limitation applies whether the alleged liability is based on contract, tort, negligence, or any other legal theory.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
            <p className="text-text-secondary leading-relaxed">
              You agree to indemnify, defend, and hold harmless Abderrahmane El Fajri from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of your use of the Site, violation of these Terms, or infringement of any rights of another party.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Contact Form</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              By submitting information through the contact form on this Site, you:
            </p>
            <ul className="list-disc list-inside text-text-secondary space-y-2">
              <li>Consent to be contacted in response to your inquiry</li>
              <li>Represent that the information provided is accurate</li>
              <li>Agree that your message is not confidential unless otherwise agreed</li>
              <li>Understand that no professional relationship is established by submitting a message</li>
            </ul>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Modifications to Terms</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              I reserve the right to modify or replace these Terms at any time. Changes will be effective immediately upon posting to the Site with an updated "Last updated" date.
            </p>
            <p className="text-text-secondary leading-relaxed">
              Your continued use of the Site after any changes indicates your acceptance of the new Terms. It is your responsibility to review these Terms periodically.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Termination</h2>
            <p className="text-text-secondary leading-relaxed">
              I reserve the right to terminate or suspend your access to the Site immediately, without prior notice, for any reason, including but not limited to breach of these Terms. All provisions that by their nature should survive termination shall survive, including ownership provisions, warranty disclaimers, and limitations of liability.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
            <p className="text-text-secondary leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of Morocco, without regard to its conflict of law provisions. Any disputes arising from these Terms or your use of the Site shall be subject to the exclusive jurisdiction of the courts of Morocco.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Severability</h2>
            <p className="text-text-secondary leading-relaxed">
              If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect. The invalid provision shall be modified to the extent necessary to make it valid and enforceable.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Entire Agreement</h2>
            <p className="text-text-secondary leading-relaxed">
              These Terms, together with the Privacy Policy, constitute the entire agreement between you and Abderrahmane El Fajri regarding your use of the Site and supersede all prior agreements and understandings.
            </p>
          </Card>

          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              If you have any questions about these Terms, please contact me at:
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
