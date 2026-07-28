import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { serviceGroups } from "@/data/services";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "Services & Expertise",
  description:
    "Web development, landing pages, social media management, Meta Ads and Canva design services in Casablanca and remotely.",
  alternates: { canonical: "/services" },
};

const groupIds = ["web-development", "social-growth", "canva-design"];

export default function ServicesPage() {
  return (
    <div className="page">
      <header className="page-header container">
        <p className="eyebrow">Services &amp; expertise</p>
        <h1>Build and grow, connected by one strategy.</h1>
        <p>
          Choose focused support for a website, campaign or content system—or
          bring them together around the same business goal.
        </p>
        <div className="service-jump-links" aria-label="Service categories">
          {serviceGroups.map((group, index) => (
            <a key={group.title} href={`#${groupIds[index]}`}>
              <span>0{index + 1}</span>
              {group.title}
            </a>
          ))}
        </div>
        <Link className="button" href="/contact">
          Discuss your project
        </Link>
      </header>

      {serviceGroups.map((group, index) => (
        <section
          id={groupIds[index]}
          className={`section service-group ${index % 2 ? "light-section" : ""}`}
          key={group.title}
        >
          <div className="container">
            <div className="service-intro">
              <span>0{index + 1}</span>
              <div>
                <h2>{group.title}</h2>
                <p>{group.intro}</p>
              </div>
            </div>
            <div className="services-grid">
              {group.services.map((service) => (
                <article key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>
                        <Check aria-hidden="true" /> {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CTASection />
    </div>
  );
}
