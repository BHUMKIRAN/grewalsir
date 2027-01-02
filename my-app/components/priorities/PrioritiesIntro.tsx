import { ArrowDown } from "lucide-react";
import { themes } from "./themes";

export default function PrioritiesIntro() {
  return (
    <section aria-labelledby="priorities-intro-heading" className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-20">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Where I’ll focus</p>
        <h2 id="priorities-intro-heading" className="mt-3 font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">The things that shape daily life.</h2>
      </div>
      <div>
        <p className="text-sm leading-7 text-slate-600 sm:text-base">These are the issues I want to work on as your councillor. They cover the places we share, the people who live here and the way the council serves them.</p>
        <nav aria-label="Priority themes" className="mt-6 flex flex-wrap gap-3">
          {themes.map((theme) => (
            <a key={theme.id} href={`#${theme.id}`} className="inline-flex items-center gap-2 rounded-full border border-[#087638] px-5 py-2.5 text-sm font-semibold text-[#087638] transition hover:bg-[#087638] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087638]">{theme.label} <ArrowDown size={15} aria-hidden="true" /></a>
          ))}
        </nav>
      </div>
    </section>
  );
}
