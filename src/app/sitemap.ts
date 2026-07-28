import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
export default function sitemap(): MetadataRoute.Sitemap { const base = "https://abderrahmane-elfajri.vercel.app"; return ["", "/work", "/services", "/about", "/contact", "/privacy", "/terms", ...projects.map(p => `/work/${p.slug}`)].map(path => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: path.startsWith("/work/") ? "monthly" as const : "weekly" as const, priority: path === "" ? 1 : .7 })); }
