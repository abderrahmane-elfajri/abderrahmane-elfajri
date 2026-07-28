import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <article className={`project-card ${featured ? "featured" : ""}`}>
    <Link href={`/work/${project.slug}`} className="project-image"><span className="project-image-label">View project</span><Image src={project.image} alt={`${project.shortTitle} interface preview`} width={1440} height={900} sizes={featured ? "(max-width: 800px) 100vw, 70vw" : "(max-width: 800px) 100vw, 45vw"}/></Link>
    <div className="project-content">
      <div className="project-meta">
        <span>{project.category}</span>
        <span className="project-status">{project.status}</span>
        </div>
        <h3><Link href={`/work/${project.slug}`}>{project.shortTitle}</Link></h3>
          <p>{project.description}</p>
          <p className="contribution">
            <strong>Contribution:</strong> {project.role.slice(0, 3).join(" · ")}</p><div className="tag-list">{project.technologies.map(item => <span key={item}>{item}</span>)}</div>
            <div className="card-actions">
              <Link href={`/work/${project.slug}`} className="text-link">View case study <ArrowUpRight aria-hidden="true"/></Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-link">Live demo <ArrowUpRight aria-hidden="true"/></a>}
            </div>
            </div>
  </article>;
}
