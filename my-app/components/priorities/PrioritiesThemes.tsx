import { priorities } from "@/data/priorities";
import { themes } from "./themes";

export default function PrioritiesThemes() {
  return themes.map((theme, index) => (
    <section key={theme.id} id={theme.id} aria-labelledby={`${theme.id}-heading`} className={`scroll-mt-20 px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20 ${index % 2 === 0 ? "bg-white" : ""}`}>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">{theme.label}</p>
          <h2 id={`${theme.id}-heading`} className="mt-3 text-balance font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">{theme.title}</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">{theme.text}</p>
        </div>
        <div className="space-y-4">
          {priorities.filter((priority) => priority.theme === theme.id).map((priority) => (
            <article key={priority.title} className={`rounded-2xl border border-[#e5ebe4] p-5 sm:p-6 ${index % 2 === 0 ? "bg-[#fbfcfa]" : "bg-white"}`}>
              <h3 className="font-serif text-xl font-bold leading-snug text-[#15243a]">{priority.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{priority.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  ));
}
