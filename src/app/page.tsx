"use client"

import Link from "next/link"
import { ArrowRight, Code2, Workflow, Sparkles, CheckCircle2, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

const stagger = {
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const skills = [
  "React", "Next.js", "TypeScript", "PHP", "Laravel",
  "Python", "Node.js", "MySQL", "MongoDB", "Docker",
  "Git", "CI/CD", "Tailwind CSS", "REST APIs"
]

const metrics = [
  { label: "Years Experience", value: "1+" },
  { label: "Projects Completed", value: "5+" },
  { label: "Happy Clients", value: "20+" },
  { label: "Code Commits", value: "300+" },
]

const services = [
  {
    icon: Code2,
    title: "SaaS Development",
    description: "Enterprise-grade SaaS platforms with scalable architecture and security.",
  },
  {
    icon: Workflow,
    title: "Web Applications",
    description: "Full-stack web applications built with modern frameworks and best practices.",
  },
  {
    icon: Sparkles,
    title: "Custom Development",
    description: "Tailored solutions for your unique business requirements and workflows.",
  },
]

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
        {/* Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 via-transparent to-accent-secondary/10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6"
            >
              Full-Stack Developer
              <br />
              <span className="gradient-text">Building Scalable Solutions</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto mb-8"
            >
              Crafting high-performance web applications with modern technologies.
              Specialized in React, Next.js, PHP, Laravel, and cloud infrastructure.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Link href="/work">
                <Button size="lg" className="group">
                  View Projects
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  Get in Touch
                </Button>
              </Link>
            </motion.div>

            {/* Skills */}
            <motion.div variants={fadeInUp} className="mt-16">
              <p className="text-text-tertiary text-sm mb-4 uppercase tracking-wider">
                Tech Stack
              </p>
              <div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto">
                {skills.map((skill, index) => (
                  <Badge key={skill} variant="default">
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-y border-border bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {metric.value}
                </div>
                <div className="text-text-secondary text-sm">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What I Build
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              From landing pages to enterprise SaaS platforms with focus on
              scalability, performance, and clean architecture.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon
              return (
                <Card key={service.title} className="group hover:scale-[1.02] transition-transform">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-gradient-from to-accent-gradient-to flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle>{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Link href="/services">
              <Button variant="outline" size="lg">
                View All Skills
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                My Approach
              </h2>
              <p className="text-text-secondary text-lg mb-8">
                I focus on writing clean, maintainable code with scalable architecture
                and comprehensive documentation.
              </p>

              <div className="space-y-4">
                {[
                  "Full-stack expertise from frontend to backend",
                  "Clean, maintainable, and scalable code",
                  "Modern development practices & patterns",
                  "Performance optimization & best practices",
                  "Comprehensive documentation",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-4">Recent Certifications</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Badge variant="success">2025</Badge>
                  <span className="text-text-secondary">Generative AI (IBM)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="success">2025</Badge>
                  <span className="text-text-secondary">AI Fundamentals (DataCamp)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="success">2024</Badge>
                  <span className="text-text-secondary">React & Python</span>
                </div>
                <p className="text-text-tertiary text-sm mt-6">
                  Continuously learning and staying updated with the latest technologies
                  and development practices.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Let's Connect
          </h2>
          <p className="text-text-secondary text-lg mb-8">
            Interested in discussing a project or collaboration? Feel free to reach out.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">
                Contact Me
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/work">
              <Button size="lg" variant="secondary">
                View Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

