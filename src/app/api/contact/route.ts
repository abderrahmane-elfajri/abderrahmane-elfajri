import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";

const attempts = new Map<string, { count: number; reset: number }>();
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now(); const entry = attempts.get(ip);
  if (entry && entry.reset > now && entry.count >= 5) return NextResponse.json({ message: "Too many enquiries. Please try again later or email directly." }, { status: 429 });
  attempts.set(ip, !entry || entry.reset <= now ? { count: 1, reset: now + 60 * 60 * 1000 } : { ...entry, count: entry.count + 1 });
  let body: unknown; try { body = await request.json(); } catch { return NextResponse.json({ message: "Invalid request." }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ message: "Please correct the highlighted fields.", errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ message: "Thanks. Your enquiry was received." });
  const apiKey = process.env.RESEND_API_KEY; const to = process.env.CONTACT_TO_EMAIL; const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) return NextResponse.json({ message: "Email delivery is not configured. Please email me directly." }, { status: 503 });
  const safe = (value: string) => value.replace(/[<>]/g, ""); const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({ from, to, replyTo: parsed.data.email, subject: `Portfolio enquiry: ${safe(parsed.data.service)} — ${safe(parsed.data.name)}`, text: `Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nCompany: ${parsed.data.company || "Not provided"}\nService: ${parsed.data.service}\nBudget: ${parsed.data.budget || "Not provided"}\nTimeline: ${parsed.data.timeline || "Not provided"}\n\n${parsed.data.message}` });
  if (error) return NextResponse.json({ message: "Email delivery failed. Please try again or email me directly." }, { status: 502 });
  return NextResponse.json({ message: "Your enquiry was sent successfully. I’ll review it and reply by email." });
}
