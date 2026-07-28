"use client";
import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "./project-card";
const categories = ["All", ...Array.from(new Set(projects.map(project => project.category)))];
export function ProjectFilter() { const [active, setActive] = useState("All"); const visible = active === "All" ? projects : projects.filter(p => p.category === active); return <><div className="filters" role="group" aria-label="Filter projects">{categories.map(category => <button type="button" key={category} onClick={() => setActive(category)} aria-pressed={active === category}>{category}</button>)}</div><div className="work-grid" aria-live="polite">{visible.map(project => <ProjectCard project={project} key={project.slug}/>)}</div></>; }
