import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Harry Grewal",
  description: "Get in touch with Harry Grewal about local issues and community priorities in Wolverhampton.",
};

export default function ContactPage() {
  return (
    <main className="min-h-[70vh] bg-[#f6f8f5]">
      <section className="relative isolate overflow-hidden bg-[#103d2b] text-white">
        <div aria-hidden="true" className="absolute -right-20 -top-40 -z-10 size-[34rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-4 -top-24 -z-10 size-[23rem] rounded-full border border-white/10" />
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a8d4ae]"><span className="size-2 rounded-full bg-[#9ad69f]" /> Here to listen</p>
          <h1 className="max-w-3xl font-serif text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">Let’s talk about<br /><span className="text-[#a8d4ae]">your community.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/75 sm:text-lg">Whether you have a question, an idea, or a local issue you’d like to raise, I’d love to hear from you.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16 lg:px-10 lg:py-20">
        <aside className="pt-2">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Get in touch</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#15243a]">Your voice matters.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">Good local representation starts with listening. Send a message and share what matters to you and your neighbourhood.</p>
          <div className="mt-8 space-y-5">
            <a href="mailto:hardev655@gmail.com" className="group flex items-start gap-4 rounded-xl border border-[#e5ebe4] bg-white p-4 transition hover:border-[#b7d5bc]">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eaf3eb] text-[#087638]"><Mail size={19} /></span>
              <span><span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Email</span><span className="mt-1 block break-all text-sm font-semibold text-[#15243a] group-hover:text-[#087638]">hardev655@gmail.com</span></span>
              <ArrowUpRight size={16} className="ml-auto shrink-0 text-slate-400" />
            </a>
            <div className="flex items-start gap-4 rounded-xl border border-[#e5ebe4] bg-white p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eaf3eb] text-[#087638]"><MapPin size={19} /></span>
              <span><span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Based in</span><span className="mt-1 block text-sm font-semibold text-[#15243a]">Wolverhampton, West Midlands</span></span>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-[#e5ebe4] bg-white p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#eaf3eb] text-[#087638]"><MessageCircle size={19} /></span>
              <span><span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">What to share</span><span className="mt-1 block text-sm font-semibold text-[#15243a]">Ideas, concerns, or a simple hello</span></span>
            </div>
          </div>
        </aside>

        <div className="rounded-2xl border border-[#e5ebe4] bg-white p-5 shadow-[0_14px_50px_rgb(25_50_35_/_0.06)] sm:p-8 lg:p-10">
          <div className="mb-7"><h2 className="font-serif text-2xl font-bold text-[#15243a]">Send a message</h2><p className="mt-2 text-sm text-slate-500">Fill in the form and I’ll get back to you as soon as I can.</p></div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
