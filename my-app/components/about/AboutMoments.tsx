import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const moments = [
  { title: "Meeting people", image: "/gallery3.jpeg", alt: "Harry Grewal shaking hands with a man at an outdoor event", position: "object-[center_38%]" },
  { title: "Campaigning together", image: "/gallery4.jpeg", alt: "Harry Grewal and a supporter holding a Vote Green sign", position: "object-[center_48%]" },
  { title: "With the local party", image: "/gallery5.jpeg", alt: "Harry Grewal smiling with a Green Party supporter", position: "object-[center_27%]" },
];

export default function AboutMoments() {
  return (
    <section aria-labelledby="about-moments-heading" className="bg-white px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#087638]">Out and about</p>
            <h2 id="about-moments-heading" className="mt-3 font-serif text-3xl font-bold text-[#15243a] sm:text-4xl">On the campaign trail.</h2>
          </div>
          <Link href="/media#gallery" className="inline-flex w-fit items-center gap-1 text-sm font-semibold text-[#087638] hover:underline">See more photos <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {moments.map((moment) => (
            <figure key={moment.image} className="relative m-0 aspect-[4/5] overflow-hidden rounded-2xl bg-[#e8eee8]">
              <Image src={moment.image} alt={moment.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className={`object-cover transition-transform duration-300 hover:scale-[1.03] ${moment.position}`} />
              <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-10 text-sm font-semibold text-white">{moment.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
