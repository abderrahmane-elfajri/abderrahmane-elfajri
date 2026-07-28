import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(200),
  company: z.string().trim().max(120).optional().default(""),
  service: z.enum(["Website Development", "Web Application", "Landing Page", "Social Media Management", "Meta Ads Management", "Canva Design", "Other"], { message: "Choose a service." }),
  budget: z.string().trim().max(100).optional().default(""), timeline: z.string().trim().max(100).optional().default(""),
  message: z.string().trim().min(20, "Please share at least 20 characters about the project.").max(5000),
  consent: z.literal("true", { message: "Consent is required to send this enquiry." }), website: z.string().max(0).optional().default(""),
});
