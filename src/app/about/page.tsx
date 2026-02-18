"use client"

import Link from "next/link"
import { ArrowRight, MapPin, Code2, Briefcase, GraduationCap, Award, Coffee, Heart, Users, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { motion } from "framer-motion"

const skills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "Next.js", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "HTML/CSS", level: 95 },
    { name: "Tailwind CSS", level: 90 },
  ],
  backend: [
    { name: "PHP", level: 90 },
    { name: "Laravel", level: 85 },
    { name: "Python", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "REST APIs", level: 90 },
  ],
  tools: [
    { name: "Git & GitHub", level: 95 },
    { name: "Docker", level: 80 },
    { name: "MySQL", level: 90 },
    { name: "MongoDB", level: 85 },
    { name: "CI/CD", level: 75 },
  ],
}

const experience = [
  {
    icon: Briefcase,
    title: "Freelance Full-Stack Developer",
    period: "2021 - Present",
    description: "Building custom web applications and e-commerce solutions for startups and SMBs. Focus on scalable architecture, clean code, and business impact.",
  },
  {
    icon: Code2,
    title: "E-Commerce Platform Developer",
    period: "2022",
    description: "Developed a full-featured e-commerce platform from scratch using PHP backend with custom frontend. Integrated payment gateways and inventory management.",
  },
  {
    icon: Code2,
    title: "React Application Developer",
    period: "2023",
    description: "Built an absence management system using React, implementing complex state management, role-based access control, and real-time notifications.",
  },
]

const certifications = [
  {
    icon: Award,
    title: "Generative AI: Introduction and Applications",
    issuer: "IBM (Coursera)",
    year: "2025",
    date: "Apr 2025",
    link: "https://www.coursera.org/account/accomplishments/verify/31IOH8ELFN75",
  },
  {
    icon: Award,
    title: "AI Fundamentals",
    issuer: "DataCamp",
    year: "2025",
    date: "Jan 2025",
    link: "https://www.datacamp.com/skill-verification/AIF0024593675737",
  },
  {
    icon: Award,
    title: "Bootstrap & jQuery - Certification Course",
    issuer: "Udemy",
    year: "2025",
    date: "Jan 2025",
    link: "https://www.udemy.com/certificate/UC-0ba9f6a5-a984-437c-89ab-97076e6c7447/",
  },
  {
    icon: Award,
    title: "Git for Beginners",
    issuer: "Udemy",
    year: "2024",
    date: "Dec 2024",
    link: "https://www.udemy.com/certificate/UC-8e1d061a-59b5-4fef-9083-d94f2d7699e5/",
  },
  {
    icon: Award,
    title: "React Crash Course: From Zero to Hero",
    issuer: "Udemy",
    year: "2024",
    date: "Oct 2024",
    link: "https://www.udemy.com/certificate/UC-630614b3-d648-44fd-a873-f19f291544fa/",
  },
  {
    icon: Award,
    title: "Python Programmer Bootcamp",
    issuer: "365 Data Science",
    year: "2024",
    date: "Nov 2024",
    link: "https://learn.365datascience.com/certificates/CC-A50846FC72/",
  },
  {
    icon: Award,
    title: "Introduction to Python",
    issuer: "365 Data Science",
    year: "2024",
    date: "Nov 2024",
    link: "https://learn.365datascience.com/certificates/CC-2B1FF1F1DD/",
  },
  {
    icon: Award,
    title: "SQL",
    issuer: "365 Data Science",
    year: "2024",
    date: "Nov 2024",
    link: "https://learn.365datascience.com/certificates/CC-B3861F4F83/",
  },
  {
    icon: Award,
    title: "Intro to AI",
    issuer: "365 Data Science",
    year: "2024",
    date: "Nov 2024",
    link: "https://learn.365datascience.com/certificates/CC-6FE6B30A14/",
  },
  {
    icon: Award,
    title: "Git and GitHub",
    issuer: "365 Data Science",
    year: "2024",
    date: "Nov 2024",
    link: "https://learn.365datascience.com/certificates/CC-D6C52F35E3/",
  },
  {
    icon: Award,
    title: "Intro to ChatGPT and Generative AI",
    issuer: "365 Data Science",
    year: "2024",
    date: "Nov 2024",
    link: "https://learn.365datascience.com/certificates/CC-EA0A812108/",
  },
  {
    icon: Award,
    title: "Intro to PowerPoint",
    issuer: "365 Financial Analyst",
    year: "2024",
    date: "2024",
    link: "https://learn.365financialanalyst.com/certificates/CC-C294D1D86B/",
  },
]

const values = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, well-documented code that others can understand and build upon.",
  },
  {
    icon: Briefcase,
    title: "Business Focus",
    description: "Understanding that code is a means to an end - solving real business problems.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working closely with clients through transparent communication and regular updates.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "Staying current with new technologies and best practices in web development.",
  },
]

const testimonials = [
  {
    name: "Client Name 1",
    role: "CEO, E-commerce Company",
    content: "Abderrahmane delivered beyond expectations. The e-commerce platform he built increased our revenue by 300% in just 6 months. Highly recommended!",
    rating: 5,
  },
  {
    name: "Client Name 2",
    role: "HR Manager, Tech Company",
    content: "The absence management system transformed our HR operations. What used to take hours now takes minutes. Professional, responsive, and skilled.",
    rating: 5,
  },
  {
    name: "Client Name 3",
    role: "Startup Founder",
    content: "Working with Abderrahmane was a pleasure. He understood our vision and translated it into a beautiful, functional web application. Great communication throughout.",
    rating: 5,
  },
]

export default function AboutPage() {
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
            <Badge variant="primary" className="mb-4">About Me</Badge>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Hi, I'm <span className="gradient-text">Abderrahmane</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-3xl">
              A full-stack developer from Casablanca, Morocco, passionate about building 
              scalable web applications that make a real impact. I combine technical expertise 
              with a business-focused mindset to deliver solutions that drive growth.
            </p>
            <div className="flex items-center gap-2 mt-6 text-text-tertiary">
              <MapPin size={20} />
              <span>Casablanca, Morocco • Available for Freelance Projects</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Code2, label: "Lines of Code", value: "50K+" },
              { icon: Briefcase, label: "Projects", value: "5+" },
              { icon: Users, label: "Happy Clients", value: "20+" },
              { icon: Coffee, label: "Coffee Consumed", value: "∞" },
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <Card key={stat.label} className="p-6 text-center">
                  <Icon className="w-8 h-8 text-accent-primary mx-auto mb-3" />
                  <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-text-tertiary text-sm">{stat.label}</div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tech Stack & Skills</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Years of hands-on experience with modern web technologies
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <Card key={category} className="p-6">
                <h3 className="text-xl font-bold capitalize mb-6">{category}</h3>
                <div className="space-y-4">
                  {skillList.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-text-secondary">{skill.name}</span>
                        <span className="text-text-tertiary text-sm">{skill.level}%</span>
                      </div>
                      <div className="h-2 bg-surface-elevated rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-accent-gradient-from to-accent-gradient-to"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-surface">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
            <p className="text-text-secondary text-lg">
              Building real products that solve real problems
            </p>
          </div>

          <div className="space-y-8">
            {experience.map((item, index) => {
              const Icon = item.icon
              return (
                <Card key={index} className="p-6 md:p-8">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-gradient-from to-accent-gradient-to flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-xl font-bold">{item.title}</h3>
                        <Badge variant="default">{item.period}</Badge>
                      </div>
                      <p className="text-text-secondary">{item.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications</h2>
            <p className="text-text-secondary text-lg">
              Continuous learning and professional development
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => {
              const Icon = cert.icon
              return (
                <a
                  key={index}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <Card className="p-6 text-center h-full hover:border-accent-primary transition-all group-hover:shadow-lg">
                    <Icon className="w-10 h-10 text-accent-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="font-bold mb-2 text-sm leading-tight">{cert.title}</h3>
                    <p className="text-text-secondary text-xs mb-2">{cert.issuer}</p>
                    <Badge variant="default" className="text-xs">{cert.date}</Badge>
                  </Card>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">My Values</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              The principles that guide my work and client relationships
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon
              return (
                <Card key={value.title} className="p-6 text-center">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-gradient-from to-accent-gradient-to flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold mb-2">{value.title}</h3>
                  <p className="text-text-secondary text-sm">{value.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              What clients say about working with me
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-primary text-accent-primary" />
                  ))}
                </div>
                <p className="text-text-secondary mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-text-tertiary text-sm">{testimonial.role}</div>
                </div>
              </Card>
            ))}
          </div>

          <p className="text-center text-text-tertiary text-sm mt-8">
            Note: Replace with real testimonials from actual clients
          </p>
        </div>
      </section>

      {/* Outside Work */}
      <section className="px-4 sm:px-6 lg:px-8 py-24 bg-surface">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Beyond Code</h2>
          </div>

          <Card className="p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <Heart className="w-8 h-8 text-accent-primary mx-auto mb-3" />
                <h3 className="font-bold mb-2">Learning</h3>
                <p className="text-text-secondary text-sm">
                  Exploring new technologies and staying updated with industry trends
                </p>
              </div>
              <div>
                <Coffee className="w-8 h-8 text-accent-primary mx-auto mb-3" />
                <h3 className="font-bold mb-2">Coffee</h3>
                <p className="text-text-secondary text-sm">
                  Fueling development sessions with quality coffee
                </p>
              </div>
              <div>
                <Users className="w-8 h-8 text-accent-primary mx-auto mb-3" />
                <h3 className="font-bold mb-2">Community</h3>
                <p className="text-text-secondary text-sm">
                  Sharing knowledge and helping fellow developers grow
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 sm:px-6 lg:px-8 py-24">
        <Card className="max-w-4xl mx-auto p-8 md:p-12 text-center bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 border-accent-primary/20">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Work Together
          </h2>
          <p className="text-text-secondary text-lg mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button size="lg">
                Get in Touch
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/work">
              <Button size="lg" variant="secondary">
                View My Work
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  )
}
