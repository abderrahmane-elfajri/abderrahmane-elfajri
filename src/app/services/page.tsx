"use client"

import Link from "next/link"
import { CheckCircle2, ArrowRight, Code2, ShoppingCart, Layout, Database, Zap, Shield, Sparkles, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const services = [
  {
    icon: Layout,
    title: "Landing Pages",
    description: "High-converting landing pages designed to capture leads and drive conversions.",
    features: [
      "Responsive design",
      "SEO optimized",
      "Fast loading speed",
      "Contact form integration",
      "Analytics setup",
    ],
  },
  {
    icon: Code2,
    title: "Web Applications",
    description: "Full-stack web applications built with modern frameworks for scalability and performance.",
    features: [
      "Custom functionality",
      "User authentication",
      "Database integration",
      "API development",
      "Admin dashboard",
    ],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Solutions",
    description: "Complete online stores with payment processing, inventory management, and order tracking.",
    features: [
      "Product catalog",
      "Payment gateway",
      "Order management",
      "Inventory tracking",
      "Customer accounts",
    ],
  },
  {
    icon: Database,
    title: "Dashboard/Admin Systems",
    description: "Powerful admin panels and dashboards for managing your business operations.",
    features: [
      "Data visualization",
      "User management",
      "Reports & analytics",
      "Role-based access",
      "Real-time updates",
    ],
  },
  {
    icon: TrendingUp,
    title: "Social Media Marketing",
    description: "Strategic social media management to grow your brand presence and engage your audience.",
    features: [
      "Content strategy & planning",
      "Social media account management",
      "Engaging post creation",
      "Community engagement",
      "Analytics & reporting",
    ],
  },
]

const pricingTiers = [
  {
    name: "Starter",
    price: "$999",
    description: "Perfect for small businesses and startups getting online",
    popular: false,
    features: [
      "Up to 5 pages",
      "Responsive design",
      "Contact form",
      "SEO optimization",
      "1 month support",
      "Google Analytics",
    ],
    cta: "Get Started",
    deliveryTime: "1-2 weeks",
  },
  {
    name: "Professional",
    price: "$2,499",
    description: "For growing businesses needing custom functionality",
    popular: true,
    features: [
      "Up to 15 pages",
      "Custom web application",
      "Database integration",
      "User authentication",
      "Admin dashboard",
      "3 months support",
      "SEO & Analytics",
      "API integration",
    ],
    cta: "Get Started",
    deliveryTime: "3-4 weeks",
  },
  {
    name: "Premium",
    price: "$5,000+",
    description: "Enterprise-grade solutions with advanced features",
    popular: false,
    features: [
      "Unlimited pages",
      "E-commerce functionality",
      "Custom features",
      "Third-party integrations",
      "Advanced security",
      "6 months support",
      "Performance optimization",
      "CI/CD pipeline",
      "Documentation",
    ],
    cta: "Contact Me",
    deliveryTime: "6-8 weeks",
  },
]

const process = [
  {
    icon: Sparkles,
    title: "Discovery",
    description: "Understanding requirements, goals, and technical constraints.",
  },
  {
    icon: Layout,
    title: "Planning & Design",
    description: "Creating architecture diagrams, wireframes, and UI mockups.",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Writing clean, maintainable code with best practices.",
  },
  {
    icon: Zap,
    title: "Testing & Launch",
    description: "Comprehensive testing and deployment to production.",
  },
  {
    icon: Shield,
    title: "Documentation",
    description: "Complete technical documentation and code comments.",
  },
]

export default function ServicesPage() {
  return (
    <div className="relative pt-24">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="primary" className="mb-4">Skills</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              What I Build
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-3xl mx-auto">
              From landing pages to enterprise SaaS platforms—here's what I create.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="p-6 hover:scale-[1.02] transition-transform">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-gradient-from to-accent-gradient-to flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                          <span className="text-text-secondary">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Development Process
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              My approach to building scalable, maintainable applications.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            {process.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.title} className="relative">
                  <Card className="p-6 text-center h-full">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent-gradient-from to-accent-gradient-to flex items-center justify-center mb-4 mx-auto">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="font-bold mb-2">{step.title}</h3>
                    <p className="text-text-secondary text-sm">{step.description}</p>
                  </Card>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to transform -translate-y-1/2" />
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-surface">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                q: "What technologies do you use?",
                a: "I work with React, Next.js, TypeScript, PHP, Laravel, Python, and modern databases like MySQL, PostgreSQL, and MongoDB.",
              },
              {
                q: "What's your development approach?",
                a: "I focus on clean architecture, scalable design patterns, and writing maintainable code with comprehensive documentation.",
              },
              {
                q: "Do you work on open source?",
                a: "Yes! I contribute to open source projects and believe in the power of community-driven development.",
              },
              {
                q: "What type of projects do you enjoy?",
                a: "I'm passionate about SaaS platforms, complex web applications, and projects that solve real-world problems.",
              },
            ].map((faq, index) => (
              <Card key={index} className="p-6">
                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                <p className="text-text-secondary">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <Card className="max-w-4xl mx-auto p-8 md:p-12 text-center bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border-accent-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Interested in Working Together?
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            Feel free to reach out if you'd like to discuss a project or collaboration.
          </p>
          <Link href="/contact">
            <Button size="lg">
              Get in Touch
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </Card>
      </section>
    </div>
  )
}
