"use client";
import { useState, type FormEvent } from "react";
import { Linkedin, Mail, MessageCircle } from "lucide-react";
import { contact } from "@/data/contact";
import { personal } from "@/data/personal";
import { Reveal } from "./Reveal";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!emailRe.test(email)) next.email = "Please enter a valid email address.";
    if (message.length < 10) next.message = "Message should be at least 10 characters.";
    setErrors(next);
    if (Object.keys(next).length) {
      (e.currentTarget.querySelector("[aria-invalid='true']") as HTMLElement | null)?.focus();
      return;
    }

    // No backend: open the visitor's email app with the message prefilled.
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  const field = "mt-2 w-full rounded-xl border bg-navy/60 px-4 py-3 text-soft placeholder:text-muted/60 focus:border-electric";

  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/10 py-32">
      <div aria-hidden className="absolute left-1/2 top-0 h-[28rem] w-[50rem] -translate-x-1/2 rounded-full bg-electric/10 blur-[140px]" />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow">07 — Contact</p>
          <h2 className="mt-4 max-w-4xl font-display text-[clamp(2.4rem,6vw,5rem)] font-semibold leading-[1.05]">{contact.headline}</h2>
          <p className="mt-6 max-w-xl text-lg text-muted">{contact.description}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contact-form" className="btn btn-primary"><MessageCircle size={16} aria-hidden /> Let&apos;s Talk</a>
            {contact.email && <a href={`mailto:${contact.email}`} className="btn btn-ghost"><Mail size={16} aria-hidden /> Send an Email</a>}
            {contact.linkedin && <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Linkedin size={16} aria-hidden /> Connect on LinkedIn</a>}
          </div>
          {contact.email && <p className="mt-6 text-sm text-muted">{contact.email} · {contact.location}</p>}
        </Reveal>

        <Reveal delay={0.1}>
          <form id="contact-form" onSubmit={onSubmit} noValidate className="mt-20 grid max-w-3xl gap-6 rounded-3xl border border-white/10 bg-midnight/30 p-8 sm:grid-cols-2">
            <h3 className="font-display text-2xl sm:col-span-2">Send a message</h3>
            <div>
              <label htmlFor="name" className="text-sm text-muted">Name</label>
              <input id="name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} className={`${field} ${errors.name ? "border-red-400" : "border-white/15"}`} />
              {errors.name && <p id="name-err" role="alert" className="mt-1 text-sm text-red-300">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="text-sm text-muted">Email</label>
              <input id="email" name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} className={`${field} ${errors.email ? "border-red-400" : "border-white/15"}`} />
              {errors.email && <p id="email-err" role="alert" className="mt-1 text-sm text-red-300">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="message" className="text-sm text-muted">Message</label>
              <textarea id="message" name="message" rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} className={`${field} resize-y ${errors.message ? "border-red-400" : "border-white/15"}`} />
              {errors.message && <p id="message-err" role="alert" className="mt-1 text-sm text-red-300">{errors.message}</p>}
            </div>
            <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
              <button className="btn btn-primary" type="submit">Send message</button>
              <p role="status" className="text-sm text-muted">{sent ? `Your email app should open now. If not, write to ${contact.email}.` : `Opens your email app addressed to ${personal.name.split(" ")[0]}.`}</p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
