import { Ear, Leaf, MessageSquareText, Scale } from "lucide-react";

const values = [
  {
    icon: Ear,
    title: "Listening first",
    text: "I want to hear from residents before decisions are made, including those who don’t usually feel heard.",
  },
  {
    icon: MessageSquareText,
    title: "Straight answers",
    text: "I’ll be honest about what the council can change, what it can’t, and what happens next.",
  },
  {
    icon: Scale,
    title: "Fairness",
    text: "Every neighbourhood deserves the same care, attention and access to support.",
  },
  {
    icon: Leaf,
    title: "Care for our city",
    text: "Clean air, green spaces and well-kept streets are part of a good life for everyone.",
  },
];

export default function AboutValues() {
  return (
    <section aria-labelledby="about-values-heading" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">What I stand for</p>
        <h2 id="about-values-heading" className="mt-3 max-w-2xl font-serif text-3xl font-bold text-[#15243a] sm:text-4xl">The values I’ll bring to the council.</h2>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <article key={title} className="rounded-2xl border border-[#e5ebe4] bg-[#fbfcfa] p-5 sm:p-6">
              <span className="grid size-11 place-items-center rounded-full bg-[#eaf3eb] text-[#087638]"><Icon size={20} aria-hidden="true" /></span>
              <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-[#15243a]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
