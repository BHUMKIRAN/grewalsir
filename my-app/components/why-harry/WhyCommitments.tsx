import Image from "next/image";
import { Check } from "lucide-react";

const commitments = [
  "Make time to listen to residents and community groups",
  "Raise your concerns with the right council teams",
  "Press for clear answers and timely action",
  "Keep you updated on what is happening",
  "Be honest about what can and can’t be changed",
];

export default function WhyCommitments() {
  return (
    <section aria-labelledby="why-commitments-heading" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">My commitment to you</p>
          <h2 id="why-commitments-heading" className="mt-3 text-balance font-serif text-3xl font-bold leading-tight text-[#15243a] sm:text-4xl">What you can expect from me.</h2>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base">If you elect me, I will:</p>
          <ul className="mt-5 divide-y divide-[#e5ebe4] border-y border-[#e5ebe4]">
            {commitments.map((commitment) => (
              <li key={commitment} className="flex items-center gap-4 py-4 text-sm font-semibold text-[#15243a] sm:text-base">
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#eaf3eb] text-[#087638]"><Check size={16} strokeWidth={2.5} aria-hidden="true" /></span>
                {commitment}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[480px] overflow-hidden rounded-2xl border border-[#e5ebe4] bg-[#e6ede4] shadow-[0_14px_50px_rgb(25_50_35_/_0.06)]">
          <Image src="/gallery6.jpeg" alt="Harry Grewal with a supporter beside a Wolverhampton Green Party banner" fill sizes="(max-width: 520px) 90vw, 480px" className="object-cover object-top" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-2 w-full bg-[linear-gradient(90deg,#087638_0_33%,#d6aa17_33%_66%,#bf3035_66%)]" />
        </div>
      </div>
    </section>
  );
}
