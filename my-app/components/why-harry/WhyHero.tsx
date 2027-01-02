export default function WhyHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#103d2b] text-white">
      <div aria-hidden="true" className="absolute -right-20 -top-40 -z-10 size-[34rem] rounded-full border border-white/10" />
      <div aria-hidden="true" className="absolute -right-4 -top-24 -z-10 size-[23rem] rounded-full border border-white/10" />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <p className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#a8d4ae]"><span className="size-2 rounded-full bg-[#9ad69f]" /> Why Harry?</p>
        <h1 className="max-w-4xl font-serif text-[2rem] font-bold leading-[1.05] tracking-tight min-[390px]:text-[2.5rem] sm:text-6xl lg:text-7xl">A councillor who<br /><span className="text-[#a8d4ae]">works for you.</span></h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">Your vote decides who speaks up for your neighbourhood. Here is why I’m asking for it, and what you can expect in return.</p>
      </div>
    </section>
  );
}
