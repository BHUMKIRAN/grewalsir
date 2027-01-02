import { priorities } from "@/data/priorities";

export default function Mypriority() {
  return (
    <section
      aria-labelledby="priorities-heading"
      className="relative isolate overflow-hidden bg-white px-5 py-10 text-[#364152] sm:px-8 sm:py-12 [container-type:inline-size]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_85%_25%,#f3faf5_0_24%,transparent_24.2%),linear-gradient(164deg,transparent_0_59%,#f4f7ef_59.2%_61%,transparent_61.2%),linear-gradient(14deg,transparent_0_74%,#f7f8ef_74.2%_76%,transparent_76.2%)]"
      />

      <h2
        id="priorities-heading"
        className="mb-8 text-center font-serif text-3xl font-bold leading-tight tracking-tight text-[#15243a] sm:mb-10 sm:text-4xl"
      >
        Priorities for Wolverhampton
        <span aria-hidden="true" className="mx-auto mt-3 block h-0.5 w-[72px] rounded-full bg-[#0c9b4a]" />
      </h2>

      <ol className="mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2">
        {priorities.map((priority, index) => (
          <li
            key={priority.title}
            className={`min-w-0 border-b border-[#cbd0d3] px-4 py-5 sm:px-5 sm:py-6 ${
              index % 2 === 0 ? "md:border-r" : ""
            }`}
          >
            <div className="mb-3 flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-dashed border-[#087638] font-serif text-xl font-bold text-[#087638]">
                {index + 1}
              </span>
              <h3 className="font-serif text-lg leading-snug text-black sm:text-xl">
                {priority.title}
              </h3>
            </div>
            <p className="text-[13px] leading-[1.55] text-[#40516a] sm:text-sm">
              {priority.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
