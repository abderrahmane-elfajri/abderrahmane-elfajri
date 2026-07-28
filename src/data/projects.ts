export type ProjectStatus = "Live" | "Prototype" | "Archived Campaign" | "Deployment being updated";

export type Project = {
  slug: string; title: string; shortTitle: string; category: string; industry: string;
  year: string; status: ProjectStatus; featured: boolean; description: string;
  problem: string; solution: string; targetUsers: string[]; role: string[];
  technologies: string[]; tools: string[]; features: string[]; challenges: { title: string; detail: string }[];
  results: string[]; lessons: string; liveUrl?: string; repositoryUrl?: string;
  image: string; isPrototype?: boolean; isArchived?: boolean;
};

export const projects: Project[] = [
  {
    slug: "artizan", shortTitle: "Artizan", title: "Artizan — Marketplace for Moroccan Artisans",
    category: "Marketplace Prototype", industry: "Local Services", year: "2026", status: "Prototype", featured: true,
    description: "An interactive marketplace concept designed to connect customers with local Moroccan artisans through service discovery, professional profiles, pricing, availability and structured onboarding.",
    problem: "Finding a trusted local artisan often depends on informal referrals, with little visibility into services, availability or pricing before contact.",
    solution: "A responsive marketplace prototype that organizes discovery, profiles and the booking journey into a clear two-sided experience. All people, reviews and activity shown in the prototype are demonstration data.",
    targetUsers: ["Customers looking for local services", "Moroccan artisans building a professional presence"],
    role: ["Information architecture", "UI/UX design", "Frontend implementation", "Responsive design", "Prototype deployment"],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"], tools: ["GitHub", "Vercel"],
    features: ["Service categories and filtering", "Artisan profile interfaces", "Availability and pricing presentation", "Booking journey", "Authentication screens", "Artisan onboarding", "Responsive layouts"],
    challenges: [{ title: "Two audiences, one system", detail: "Customer discovery and artisan onboarding needed distinct journeys without making navigation feel fragmented." }, { title: "Honest prototype presentation", detail: "Interface data is clearly treated as demonstration content rather than real marketplace activity." }],
    results: ["Responsive prototype successfully deployed", "Customer and artisan journeys organized into one interface", "Core marketplace interactions demonstrated without unsupported backend claims"],
    lessons: "A future release should validate demand with artisans and customers before adding persistent bookings, verified reviews, authentication and payments.",
    liveUrl: "https://v0-morocco-artisan-platform.vercel.app/", image: "/projects/artizan.svg", isPrototype: true,
  },
  {
    slug: "solva-metallique", shortTitle: "Solva Métallique", title: "Solva Métallique — Industrial Lead-Generation Website",
    category: "Business Website", industry: "Metal Construction and Industrial Welding", year: "2025", status: "Live", featured: true,
    description: "A responsive corporate website for a Casablanca metal-construction company, combining an industrial identity, clear service presentation, local search foundations and direct quotation paths.",
    problem: "Industrial prospects need to understand capabilities quickly and reach the company with enough context to request a quotation.",
    solution: "A structured business website that gives services and project media priority, then routes qualified visitors toward phone, WhatsApp and quotation actions.",
    targetUsers: ["Construction companies", "Architects and property owners", "Casablanca businesses requiring metalwork"],
    role: ["Content structure", "UI implementation", "Responsive design", "Local SEO foundations", "WhatsApp conversion flow", "Deployment"],
    technologies: ["HTML5", "CSS3", "JavaScript"], tools: ["GitHub Pages"],
    features: ["Industrial service presentation", "Project gallery", "Quotation path", "WhatsApp contact", "Responsive navigation", "Local-business content structure"],
    challenges: [{ title: "Technical services made scannable", detail: "Dense service information was grouped around buyer intent and clear next actions." }, { title: "Mobile lead generation", detail: "Contact actions remain prominent and usable on small screens." }],
    results: ["Business website successfully deployed", "Service information organized for faster scanning", "Direct WhatsApp and quotation paths implemented"],
    lessons: "A next version can improve media consistency and add verified project details as the company approves them.",
    liveUrl: "https://abderrahmane-elfajri.github.io/Solva-Metallique/", repositoryUrl: "https://github.com/abderrahmane-elfajri/Solva-Metallique", image: "/projects/solva.svg",
  },
  {
    slug: "gidaprint", shortTitle: "GIDAPRINT", title: "GIDAPRINT — Print, Web and Digital Marketing Agency Website",
    category: "Multi-Service Business Website", industry: "Printing and Digital Communication", year: "2025", status: "Live", featured: true,
    description: "A multi-page agency website organizing printing, signage, promotional products, web development and social media services into a clear customer journey.",
    problem: "A broad service catalogue can feel disconnected and make it difficult for prospects to identify the right offer or request a quote.",
    solution: "A multi-page structure that groups services by need and connects portfolio evidence, WhatsApp contact and quotation prompts across the journey.",
    targetUsers: ["Local businesses", "Event and retail teams", "Brands needing print and digital communication"],
    role: ["Information architecture", "UI implementation", "Responsive navigation", "Content structure", "Local SEO foundations", "Deployment"],
    technologies: ["HTML5", "CSS3", "JavaScript"], tools: ["GitHub Pages"],
    features: ["Multi-page service architecture", "Printing and signage pages", "Promotional product presentation", "Web and social-media services", "Quote request flow", "WhatsApp conversion"],
    challenges: [{ title: "One coherent offer", detail: "Print, web and marketing services were organized without losing the connection between them." }, { title: "Conversion across many pages", detail: "Consistent quotation and WhatsApp actions keep the next step visible." }],
    results: ["Multi-page website successfully deployed", "Service catalogue grouped into clearer paths", "Web and marketing services connected in one presentation"],
    lessons: "Future iterations can add verified case studies and campaign creative once approved assets and results are available.",
    liveUrl: "https://abderrahmane-elfajri.github.io/gidaprint/", repositoryUrl: "https://github.com/abderrahmane-elfajri/gidaprint", image: "/projects/gidaprint.svg",
  },
  {
    slug: "studycircle", shortTitle: "StudyCircle", title: "StudyCircle — Multilingual Education Campaign Landing Page",
    category: "Campaign Landing Page", industry: "Education", year: "2025", status: "Archived Campaign", featured: false,
    description: "A multilingual campaign page presenting an online summer education program with academic tracks, schedules, pricing, FAQs and registration calls to action.",
    problem: "Parents and students needed one accessible place to compare a time-bound program across three languages.",
    solution: "A campaign-focused landing page with structured program information and multilingual navigation. It is retained as an archived campaign rather than an active offer.",
    targetUsers: ["Students", "Parents and guardians"], role: ["Landing-page structure", "Frontend implementation", "Multilingual layouts", "Responsive design", "Deployment"],
    technologies: ["HTML5", "CSS3", "JavaScript"], tools: ["GitHub Pages"],
    features: ["Arabic, French and English content", "Program tracks", "Weekly schedule", "Pricing presentation", "FAQs", "Registration calls to action"],
    challenges: [{ title: "Multilingual hierarchy", detail: "Layouts needed to remain readable across different text lengths and Arabic directionality." }],
    results: ["Campaign landing page deployed", "Three-language content structure completed", "Program, pricing and registration information consolidated"],
    lessons: "Archived campaign dates must remain clearly labelled; a future edition should move dates and schedules into a single editable data source.",
    liveUrl: "https://abderrahmane-elfajri.github.io/Studycirecle/", repositoryUrl: "https://github.com/abderrahmane-elfajri/Studycirecle", image: "/projects/studycircle.svg", isArchived: true,
  },
  {
    slug: "allo-urgence-medical", shortTitle: "Allô Urgence Médical", title: "Allô Urgence Médical — Emergency Medical Transport Website",
    category: "Emergency Service Landing Page", industry: "Medical Transport", year: "2025", status: "Deployment being updated", featured: false,
    description: "A mobile-first emergency-service concept designed to provide fast access to ambulance, medical transport and telephone contact information in Casablanca.",
    problem: "People seeking medical transport need immediate, legible contact routes with minimal navigation.",
    solution: "A focused mobile layout prioritizing telephone and WhatsApp actions. The public deployment is currently unavailable, so no live link is published.",
    targetUsers: ["People arranging medical transport", "Families and caregivers"], role: ["Content hierarchy", "Mobile-first UI", "Contact-flow design", "Frontend implementation"],
    technologies: ["HTML5", "CSS3", "JavaScript"], tools: ["GitHub Pages"],
    features: ["Immediate phone action", "WhatsApp contact", "Service summaries", "Intervention steps", "Mobile-first layout"],
    challenges: [{ title: "Urgent information hierarchy", detail: "Primary contact actions must remain obvious without relying on unverified response-time claims." }],
    results: ["Mobile-first contact experience completed", "Service and intervention information organized", "Broken deployment link withheld from visitors"],
    lessons: "Before republishing, telephone and WhatsApp links, privacy content, medical wording and the GitHub Pages entry point require a full operational review.",
    repositoryUrl: "https://github.com/abderrahmane-elfajri/All--Urgence-Medical", image: "/projects/medical.svg",
  }
];

export const featuredProjects = projects.filter((project) => project.featured);
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
