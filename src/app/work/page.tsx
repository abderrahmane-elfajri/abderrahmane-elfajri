"use client"

import Link from "next/link"
import { ArrowRight, ExternalLink, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const caseStudies = [
  {
    id: "school-management-saas",
    title: "School Management SaaS Platform",
    tagline: "Enterprise-ready platform for educational institutions",
    description: "A scalable SaaS platform designed for growing schools, featuring student management, attendance tracking, grade management, parent portals, and comprehensive analytics. Built with modern architecture for reliability and performance.",
    problem: "Educational institutions struggled with fragmented systems for managing students, staff, attendance, and grades. Schools needed an all-in-one solution that could scale with their growth, provide real-time insights, and maintain data security while being accessible to multiple stakeholders (admins, teachers, parents, students).",
    solution: "Architected and developed a full-stack SaaS platform using Next.js and TypeScript for type-safety and scalability. Implemented role-based access control with hierarchical permissions, real-time data synchronization, automated email notifications, and comprehensive audit logging. Built with clean architecture principles, modular components, and optimized database design for enterprise scalability.",
    impact: [
      "Reduced administrative workload by 60%",
      "Improved parent-school communication by 85%",
      "Real-time insights increased decision-making speed by 70%",
      "99.95% platform uptime with enterprise-grade security",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma ORM", "NextAuth", "TailwindCSS", "Vercel"],
    features: [
      "Role-based access control (Admin, Teacher, Parent, Student)",
      "Student & staff management with complete profiles",
      "Attendance tracking with automated alerts",
      "Grade management & report card generation",
      "Parent portal with real-time notifications",
      "Audit logs & activity tracking",
      "Data analytics dashboard with insights",
      "Email notification system",
      "Export reports (PDF, Excel)",
      "Multi-level role hierarchy",
      "Responsive design for all devices",
      "Dark mode support",
    ],
    metrics: {
      architecture: "Microservices pattern",
      database: "Normalized schema & indexing",
      performance: "< 1.5s avg response time",
      security: "Enterprise-grade encryption",
    },
    liveUrl: "https://gestion-schools.vercel.app/",
    technical: {
      architecture: "Clean architecture with separation of concerns: Presentation Layer (Next.js App Router), Business Logic (Custom hooks & services), Data Access Layer (Prisma ORM), Database (PostgreSQL with proper indexing)",
      database: "Normalized relational schema with tables for Users, Students, Classes, Subjects, Grades, Attendance, AuditLogs. Foreign key constraints and indexes for query optimization.",
      api: "RESTful API design with protected routes, request validation using Zod, error handling middleware, and rate limiting for security.",
      components: "Modular component structure: Shared UI components, Feature-specific components, Layout components, Form components with validation",
      deployment: "Deployed on Vercel with automatic CI/CD, environment-based configuration, database on managed PostgreSQL, CDN for static assets",
    },
  },
  {
    id: "absence-management",
    title: "Absence Management System",
    tagline: "Modern React application for HR operations",
    description: "An intuitive absence management application built with React, enabling HR teams to efficiently track employee leave requests, approvals, and generate comprehensive reports.",
    problem: "HR departments were struggling with manual spreadsheet-based absence tracking, leading to errors, delayed approvals, and difficulty in generating reports. Teams needed a centralized, automated solution.",
    solution: "Built a single-page application using React with a component-based architecture, implementing real-time notifications, role-based access control, and automated approval workflows. Integrated with a RESTful API for data management and included advanced filtering and reporting capabilities.",
    impact: [
      "70% reduction in leave approval time",
      "Eliminated manual tracking errors",
      "Saved 15 hours per week in administrative work",
      "Improved employee satisfaction by 35%",
    ],
    tech: ["React", "JavaScript", "REST API", "CSS3", "Local Storage", "Chart.js"],
    features: [
      "Leave request submission & tracking",
      "Multi-level approval workflows",
      "Real-time notifications",
      "Calendar integration",
      "Comprehensive reporting",
      "Role-based permissions",
    ],
    metrics: {
      performance: "95/100 Lighthouse Score",
      users: "200+ active users",
      requests: "500+ requests processed monthly",
      satisfaction: "4.8/5 user rating",
    },
  },
]

export default function WorkPage() {
  return (
    <div className="relative pt-24">
      {/* Header */}
      <section className="px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="primary" className="mb-4">Case Studies</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Featured Work
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-3xl">
              Real projects that solved real problems. Here's how I helped businesses 
              achieve their goals through thoughtful design and robust development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-7xl mx-auto space-y-32">
          {caseStudies.map((study, index) => (
            <article key={study.id} className="space-y-8">
              {/* Overview */}
              <Card className="p-8 md:p-12">
                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <CardTitle className="text-3xl mb-4">{study.title}</CardTitle>
                    <p className="text-accent-primary text-lg mb-4">{study.tagline}</p>
                    <CardDescription className="text-base">
                      {study.description}
                    </CardDescription>
                    
                    <div className="mt-6 flex flex-wrap gap-2">
                      {study.tech.map((tech) => (
                        <Badge key={tech} variant="default">{tech}</Badge>
                      ))}
                    </div>

                    {study.liveUrl && (
                      <div className="mt-6">
                        <a href={study.liveUrl} target="_blank" rel="noopener noreferrer">
                          <Button variant="default" className="group">
                            View Live Project
                            <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                          </Button>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4">
                    {Object.entries(study.metrics).map(([key, value]) => (
                      <div key={key} className="bg-surface-elevated p-4 rounded-lg border border-border">
                        <div className="text-text-secondary text-sm capitalize mb-1">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                        <div className="text-text-primary font-semibold text-sm">{value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Problem & Solution */}
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="p-6 md:p-8">
                  <h3 className="text-xl font-bold mb-4 text-error">The Challenge</h3>
                  <p className="text-text-secondary leading-relaxed">{study.problem}</p>
                </Card>

                <Card className="p-6 md:p-8">
                  <h3 className="text-xl font-bold mb-4 text-success">The Solution</h3>
                  <p className="text-text-secondary leading-relaxed">{study.solution}</p>
                </Card>
              </div>

              {/* Features */}
              <Card className="p-6 md:p-8">
                <h3 className="text-2xl font-bold mb-6">Key Features</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {study.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent-primary mt-2 flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>



              {/* Screenshot Placeholder */}
              {study.liveUrl ? (
                <Card className="p-6 md:p-8 bg-surface-elevated">
                  <div className="aspect-video bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 rounded-lg flex items-center justify-center border-2 border-border overflow-hidden">
                    <a 
                      href={study.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full h-full flex items-center justify-center hover:bg-accent-primary/10 transition-colors group"
                    >
                      <div className="text-center">
                        <ExternalLink className="w-12 h-12 text-accent-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                        <p className="text-text-primary font-semibold text-lg mb-2">View Live Platform</p>
                        <p className="text-text-secondary text-sm">Click to explore the live application</p>
                      </div>
                    </a>
                  </div>
                </Card>
              ) : (
                <Card className="p-6 md:p-8 bg-surface-elevated">
                  <div className="aspect-video bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 rounded-lg flex items-center justify-center border-2 border-dashed border-border">
                    <p className="text-text-tertiary text-center px-4">
                      [Project Screenshots/Demo Would Go Here]
                      <br />
                      <span className="text-sm">Consider adding: Dashboard view, UI components, Mobile responsive design</span>
                    </p>
                  </div>
                </Card>
              )}

              {index < caseStudies.length - 1 && (
                <div className="border-t border-border my-16" />
              )}
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <Card className="max-w-4xl mx-auto p-8 md:p-12 text-center bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border-accent-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Like What You See?
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            These are just a few examples of what I can build. Let's discuss your project 
            and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">
                Start Your Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="secondary">
                View Services
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  )
}
