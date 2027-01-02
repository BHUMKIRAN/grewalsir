const steps = [
  {
    title: "You tell me what matters",
    text: "Share a concern or an idea by message, or in person when I’m out in the community.",
  },
  {
    title: "I raise it with the right people",
    text: "I’ll take it to the council team, local service or community group that can act on it.",
  },
  {
    title: "I follow it up and report back",
    text: "I’ll press for a clear response and let you know where things stand.",
  },
];

export default function AboutApproach() {
  return (
    <section aria-labelledby="about-approach-heading" className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-20">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">How I’ll work for you</p>
        <h2 id="about-approach-heading" className="mt-3 font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">From your doorstep to the council.</h2>
        <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">Raising an issue should be simple, and you should always know what happened to it.</p>
      </div>
      <ol className="divide-y divide-[#dbe4da] border-y border-[#dbe4da]">
        {steps.map((step, index) => (
          <li key={step.title} className="flex gap-4 py-5 sm:gap-5 sm:py-6">
            <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full border border-dashed border-[#087638] font-serif text-xl font-bold text-[#087638]">{index + 1}</span>
            <div>
              <h3 className="font-serif text-xl font-bold leading-snug text-[#15243a]">{step.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
