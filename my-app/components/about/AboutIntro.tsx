import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const facts = [
  { label: "Standing for", value: "Wolverhampton City Council" },
  { label: "Party", value: "Green Party" },
  { label: "Based in", value: "Wolverhampton, West Midlands" },
];

export default function AboutIntro() {
  return (
    <section aria-labelledby="about-intro-heading" className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-20">
      <div className="relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden rounded-2xl border border-[#e5ebe4] bg-[#e6ede4] shadow-[0_14px_50px_rgb(25_50_35_/_0.06)]">
        <Image src="/profile.jpeg" alt="Portrait of Harry Grewal" fill sizes="(max-width: 520px) 90vw, 440px" className="object-cover object-top" />
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-full bg-[linear-gradient(90deg,#087638_0_33%,#d6aa17_33%_66%,#bf3035_66%)]" />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Who I am</p>
        <h2 id="about-intro-heading" className="mt-3 font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">A local voice, ready to listen.</h2>
        <div className="mt-5 space-y-5 text-sm leading-7 text-slate-600 sm:text-base">
          <p>I’m standing because I believe residents should be heard on the decisions that shape their streets, services and neighbourhoods. The best ideas for Wolverhampton come from the people who live here.</p>
          <p>As part of the Green Party, I want a fairer, greener city: safer streets, real opportunities for young people, support for local businesses and services that people can depend on.</p>
        </div>
        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          {facts.map((fact) => (
            <div key={fact.label} className="rounded-xl border border-[#e5ebe4] bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{fact.label}</dt>
              <dd className="mt-1 text-sm font-semibold text-[#15243a]">{fact.value}</dd>
            </div>
          ))}
        </dl>
        <Link href="/vision" className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#087638] px-5 py-2.5 text-sm font-semibold text-[#087638] transition hover:bg-[#087638] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087638]">Read my vision <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
