import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, HeartHandshake, Leaf, ShieldCheck, Users, Wrench } from "lucide-react";

export const metadata: Metadata = {
  title: "My Vision for Wolverhampton | Harry Grewal",
  description:
    "Harry Grewal's vision for a safer, cleaner and more opportunity-filled Wolverhampton, shaped by listening to residents and working together.",
};

const commitments = [
  {
    icon: ShieldCheck,
    title: "Neighbourhoods where people feel safe",
    text: "Every resident should feel at home in their neighbourhood. I will listen to local concerns and work with the council, police and community partners on practical steps for safer streets and welcoming public spaces.",
  },
  {
    icon: Wrench,
    title: "Streets and services people can rely on",
    text: "Potholes, fly-tipping and missed service requests affect daily life. I will help residents raise issues, follow up with the right council teams and press for clear updates and timely action.",
  },
  {
    icon: Users,
    title: "Opportunity at every stage of life",
    text: "Young people deserve routes into skills, training and good work. Families, carers and older residents deserve support that is easy to find and treats them with dignity. I will champion services and partnerships that help people move forward.",
  },
  {
    icon: Leaf,
    title: "A cleaner, greener city",
    text: "Parks, clean air and well-kept shared spaces make Wolverhampton healthier and more enjoyable. I will support local action to care for our environment and make sure every neighbourhood can take pride in its surroundings.",
  },
  {
    icon: HeartHandshake,
    title: "A strong voice for every community",
    text: "Good decisions begin with listening. I will make time for residents, work alongside community groups and local businesses, and keep people informed about what happens after they raise a concern.",
  },
];

export default function VisionPage() {
  return (
    <main className="bg-[#f6f8f5]">
      <section className="relative isolate overflow-hidden bg-[#103d2b] text-white">
        <div aria-hidden="true" className="absolute -right-20 -top-40 -z-10 size-[34rem] rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -right-4 -top-24 -z-10 size-[23rem] rounded-full border border-white/10" />
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a8d4ae]"><span className="size-2 rounded-full bg-[#9ad69f]" /> A city that works for everyone</p>
          <h1 className="max-w-4xl font-serif text-[2rem] font-bold leading-[1.05] tracking-tight min-[390px]:text-[2.5rem] sm:text-6xl lg:text-7xl">My vision for<br /><span className="text-[#a8d4ae]">Wolverhampton.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">A safer, cleaner and more hopeful city, where every neighbourhood is heard and every resident has the chance to thrive.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">The city we can build together</p>
          <h2 className="mt-3 font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">Progress starts by listening locally.</h2>
        </div>
        <div className="space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
          <p>Wolverhampton is full of people who care about where they live and are ready to help their communities flourish. My vision is to turn that energy into steady, practical progress across our neighbourhoods.</p>
          <p>As a council representative, I believe the job is to listen carefully, speak up for residents and work with others to get things done. That means being accessible, being honest about what can be changed, and keeping people updated when they ask for help.</p>
        </div>
      </section>

      <section aria-labelledby="vision-commitments" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">What this means in practice</p>
          <h2 id="vision-commitments" className="mt-3 max-w-2xl font-serif text-3xl font-bold text-[#15243a] sm:text-4xl">A vision built around everyday life.</h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-[#e5ebe4] bg-[#fbfcfa] p-5 sm:p-6">
                <span className="grid size-11 place-items-center rounded-full bg-[#eaf3eb] text-[#087638]"><Icon size={20} aria-hidden="true" /></span>
                <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-[#15243a]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-12 sm:px-8 sm:py-16 md:flex-row md:items-center md:justify-between lg:px-10">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Your voice matters</p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#15243a] sm:text-3xl">What would you like to see change?</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">Tell me what matters in your neighbourhood and help shape the work ahead.</p>
        </div>
        <Link href="/contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#087638] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#075d2d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087638]">Share your thoughts <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    </main>
  );
}
