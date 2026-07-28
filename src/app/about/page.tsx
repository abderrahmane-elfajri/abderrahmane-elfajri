import type { Metadata } from "next";
import Link from "next/link";
import { skillGroups } from "@/data/skills";
import { certifications } from "@/data/certifications";
import { CTASection } from "@/components/cta-section";
export const metadata: Metadata = { title: "About", description: "About Abderrahmane El Fajri, a full-stack developer and digital growth specialist based in Casablanca.", alternates: { canonical: "/about" } };
export default function AboutPage() {
    return (
    <div className="page">
        <header className="page-header container">
            <p className="eyebrow">About Abderrahmane</p>
            <h1>Clear communication. Practical solutions. Work built around the goal.</h1>
        </header>
        <section className="section compact">
            <div className="container about-grid">
                <div>
                    <h2>Full-stack development meets digital growth.</h2>
                </div>
                <div className="prose">
                    <p>I’m Abderrahmane El Fajri, a full-stack developer and digital-growth specialist based in Casablanca. I help businesses build professional digital experiences and connect those experiences with content, advertising and lead-generation strategies.</p>
                    <p>My work covers responsive websites, web applications, social media planning, Meta Ads and Canva content design. I focus on clear communication, practical solutions and work that supports measurable business goals.</p>
                    <dl className="facts">
                        <div>
                            <dt>Location</dt>
                            <dd>Casablanca, Morocco</dd>
                        </div>
                        <div>
                            <dt>Languages</dt>
                            <dd>Arabic, French, English</dd>
                        </div>
                        <div>
                            <dt>Available for</dt>
                            <dd>Freelance, agency and remote collaboration</dd>
                        </div>
                    </dl>
                    <Link href="/contact" className="button">Start a conversation</Link>
                </div>
            </div>
        </section>
        <section className="section light-section">
            <div className="container">
                <div className="section-heading on-light">
                    <p className="eyebrow">Capabilities</p>
                    <h2>Useful levels, not arbitrary percentages.</h2>
                </div>
                <div className="skill-groups">
                    {skillGroups.map(group => (
                        <article key={group.level}>
                            <h3>{group.level}</h3>
                            <div className="tag-list">
                                {group.skills.map(skill => (
                                    <span key={skill}>{skill}</span>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
        <section className="section">
            <div className="container values">
                <h2>How I work</h2>
                <div>
                    {[
                        {
                            t: "Clarity before complexity",
                            p: "Scope, audience and the next action should be understood before implementation begins."
                        },
                        {
                            t: "Evidence before claims",
                            p: "I present verified technology, visible work and real outcomes—never decorative metrics."
                        },
                        {
                            t: "Local context, broad standards",
                            p: "Moroccan user behavior and business needs are considered alongside accessibility and modern web practice."
                        }
                    ].map(x => (
                        <article key={x.t}>
                            <h3>{x.t}</h3>
                            <p>{x.p}</p>
                        </article>
                    ))}
                </div>
                {certifications.length > 0 && (
                    <Link href="/credentials">View all credentials</Link>
                )}
            </div>
        </section>
        <CTASection />
    </div>
    );
}
