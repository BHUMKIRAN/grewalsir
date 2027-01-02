const reasons = [
  {
    title: "Your community comes first",
    text: "I’m standing to represent residents. What you tell me about your street and your services will guide what I raise at the council.",
  },
  {
    title: "A focus on everyday issues",
    text: "Safer streets, fly-tipping, potholes and missed service requests affect daily life. They deserve a councillor’s full attention.",
  },
  {
    title: "A fairer, greener choice",
    text: "As a Green Party candidate, I’ll speak up for cleaner air, better green spaces and fair access to support across Wolverhampton.",
  },
];

export default function WhyReasons() {
  return (
    <section aria-labelledby="why-reasons-heading" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Three good reasons</p>
      <h2 id="why-reasons-heading" className="mt-3 max-w-2xl text-balance font-serif text-3xl font-bold text-[#15243a] sm:text-4xl">Why I’m asking for your vote.</h2>
      <ol className="mt-9 grid gap-4 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <li key={reason.title} className="rounded-2xl border border-[#e5ebe4] bg-white p-5 sm:p-6">
            <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-full border border-dashed border-[#087638] font-serif text-xl font-bold text-[#087638]">{index + 1}</span>
            <h3 className="mt-4 font-serif text-xl font-bold leading-snug text-[#15243a]">{reason.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{reason.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
