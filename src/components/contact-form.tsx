"use client";
import { useState } from "react";
type FormState = { status: "idle" | "sending" | "success" | "error"; message?: string; errors?: Record<string, string[]> };
export function ContactForm() {
 const [state, setState] = useState<FormState>({ status: "idle" });
 async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault();
 setState({ status: "sending" });
 const form = event.currentTarget;
 const payload = Object.fromEntries(new FormData(form)); try { const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
 const data = await response.json();
 if (!response.ok) { setState({ status: "error", message: data.message, errors: data.errors }); return; } form.reset();
 setState({ status: "success", message: data.message }); } catch { setState({ status: "error", message: "The message could not be sent. Please email me directly." }); } }
 const error = (name: string) => state.errors?.[name]?.[0];
 return <form className="contact-form" onSubmit={submit} noValidate><div className="honeypot" aria-hidden="true"><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off"/></div><div className="form-grid">
  <Field name="name" label="Full name" required error={error("name")}/><Field name="email" label="Email" type="email" required error={error("email")}/><Field name="company" label="Company (optional)" error={error("company")}/>
  <label>Service needed<select name="service" required aria-describedby={error("service") ? "service-error" : undefined}><option value="">Choose a service</option>{["Website Development", "Web Application", "Landing Page", "Social Media Management", "Meta Ads Management", "Canva Design", "Other"].map(x => <option key={x}>{x}</option>)}</select>{error("service") && <span className="field-error" id="service-error">{error("service")}</span>}</label>
  <Field name="budget" label="Estimated budget (optional)"/><Field name="timeline" label="Project timeline (optional)"/>
 </div>
 <label>Message<textarea name="message" rows={7} required aria-describedby={error("message") ? "message-error" : undefined}/>{error("message") && <span className="field-error" id="message-error">{error("message")}</span>}</label><label className="consent"><input type="checkbox" name="consent" value="true" required/><span>I agree that my details may be used to respond to this enquiry. See the <a href="/privacy">privacy policy</a>.</span></label>{error("consent") && <span className="field-error">{error("consent")}</span>}<button className="button" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Send project enquiry"}</button><p className={`form-status ${state.status}`} aria-live="polite">{state.message}</p></form>;
}
function Field({ name, label, type = "text", required, error }: { name: string; label: string; type?: string; required?: boolean; error?: string }) { const id = `${name}-error`; return <label>{label}<input name={name} type={type} required={required} aria-invalid={!!error} aria-describedby={error ? id : undefined}/>{error && <span className="field-error" id={id}>{error}</span>}</label>; }
