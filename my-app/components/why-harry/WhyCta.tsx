import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WhyCta() {
  return (
    <section className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Still deciding?</p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#15243a] sm:text-3xl">Ask me anything.</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">If there is something you want to know before you vote, I’d be glad to hear from you.</p>
        </div>
        <Link href="/contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-[#087638] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#075d2d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087638]">Ask a question <ArrowRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
  );
}
