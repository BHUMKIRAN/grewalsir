import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const questions = [
  {
    question: "Which party is Harry standing for?",
    answer: "Harry is a Green Party candidate for Wolverhampton City Council.",
    link: { href: "/about", label: "More about Harry" },
  },
  {
    question: "What are Harry’s priorities?",
    answer: "They include safer and cleaner neighbourhoods, opportunities for young people, support for families and older residents, and reliable council services.",
    link: { href: "/priorities", label: "See all priorities" },
  },
  {
    question: "How can I raise a local issue?",
    answer: "Send a message through the contact page. Say what the problem is and where it is, so it can be raised with the right people.",
    link: { href: "/contact", label: "Contact Harry" },
  },
];

export default function WhyQuestions() {
  return (
    <section aria-labelledby="why-questions-heading" className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-20">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Good to know</p>
        <h2 id="why-questions-heading" className="mt-3 text-balance font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">Questions you may have.</h2>
      </div>
      <div className="space-y-3">
        {questions.map((item) => (
          <details key={item.question} className="group rounded-2xl border border-[#e5ebe4] bg-white">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-serif text-lg font-bold leading-snug text-[#15243a] transition-colors hover:text-[#087638] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087638] sm:px-6 [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus size={20} aria-hidden="true" className="shrink-0 text-[#087638] transition-transform group-open:rotate-45" />
            </summary>
            <div className="px-5 pb-5 sm:px-6 sm:pb-6">
              <p className="text-sm leading-6 text-slate-600">{item.answer}</p>
              <Link href={item.link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#087638] hover:underline">{item.link.label} <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
