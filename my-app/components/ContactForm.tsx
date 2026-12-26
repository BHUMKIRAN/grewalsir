"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) throw new Error("Message delivery is not configured yet.");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const fieldClass = "mt-2 w-full rounded-lg border border-slate-200 bg-[#fcfdfb] px-4 py-3 text-sm text-[#15243a] outline-none transition placeholder:text-slate-400 focus:border-[#087638] focus:ring-4 focus:ring-[#087638]/10";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold text-[#263449]">Your name <span className="text-[#087638]">*</span><input className={fieldClass} name="name" autoComplete="name" placeholder="Jane Smith" required maxLength={100} /></label>
        <label className="text-sm font-semibold text-[#263449]">Email address <span className="text-[#087638]">*</span><input className={fieldClass} name="email" type="email" autoComplete="email" placeholder="jane@example.com" required maxLength={254} /></label>
      </div>
      <label className="block text-sm font-semibold text-[#263449]">Subject <span className="text-[#087638]">*</span><input className={fieldClass} name="subject" placeholder="What would you like to discuss?" required maxLength={150} /></label>
      <label className="block text-sm font-semibold text-[#263449]">Your message <span className="text-[#087638]">*</span><textarea className={`${fieldClass} min-h-36 resize-y`} name="message" placeholder="Tell me a little about it..." required maxLength={5000} /></label>
      <label className="flex items-start gap-3 text-xs leading-5 text-slate-500"><input className="mt-1 size-4 accent-[#087638]" type="checkbox" required /><span>I agree that my details can be used to respond to this message.</span></label>
      <button type="submit" disabled={status === "sending"} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#087638] px-6 text-sm font-bold text-white shadow-sm transition hover:bg-[#065d2c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087638] disabled:cursor-wait disabled:opacity-70">
        {status === "sending" ? <><LoaderCircle size={17} className="animate-spin" /> Sending...</> : <>Send message <ArrowRight size={17} /></>}
      </button>
      <p aria-live="polite" className={`min-h-5 text-sm ${status === "success" ? "text-[#087638]" : "text-rose-700"}`}>
        {status === "success" ? "Thanks for reaching out. Your message has been sent." : status === "error" ? "We couldn’t send your message. Please email using the address shown." : ""}
      </p>
    </form>
  );
}
