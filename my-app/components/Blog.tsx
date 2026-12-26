import Image from "next/image";

const stories = [
  {
    category: "Community listening",
    title: "A stronger Wolverhampton starts with listening",
    excerpt:
      "Good local representation begins by hearing directly from the people who live and work in our neighbourhoods.",
    detail:
      "I want to make space for residents to raise the issues that matter to them, hear a clear response, and help shape practical action in their communities.",
    image: "/blog.jpeg",
    imageAlt: "Residents gathered at a local campaign event",
    imageClass: "object-[center_35%]",
  },
  {
    category: "Safer neighbourhoods",
    title: "Working together for safer streets",
    excerpt:
      "Residents deserve to feel safe in their streets, parks, and the places they use every day.",
    detail:
      "Safer neighbourhoods take partnership. I will listen to local concerns and work with residents, community groups, the council, and relevant services to press for solutions.",
    image: "/blog1.jpeg",
    imageAlt: "Wolverhampton campaign poster celebrating local residents",
    imageClass: "object-[center_50%]",
  },
  {
    category: "Local opportunity",
    title: "Backing opportunity across our city",
    excerpt:
      "Young people, local employers, and independent businesses all have a part in Wolverhampton’s future.",
    detail:
      "I want to champion stronger links between residents and opportunities in training, work, and local enterprise, while listening to what businesses and young people need to thrive.",
    image: "/vision.jpeg",
    imageAlt: "Harry Grewal",
    imageClass: "object-[center_65%]",
  },
];

export default function Blog() {
  return (
    <section aria-labelledby="blog-heading" className="relative isolate overflow-hidden bg-white px-5 py-12 text-[#263449] sm:px-8 sm:py-16 [container-type:inline-size]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(164deg,transparent_0_16%,#f5f8f3_16.2%_17.5%,transparent_17.7%_37%,#f5f8f3_37.2%_38.5%,transparent_38.7%),linear-gradient(15deg,transparent_0_77%,#f6f8f3_77.2%_79%,transparent_79.2%)]" />
      <h2 id="blog-heading" className="mb-8 text-center font-serif text-3xl font-bold tracking-tight text-[#15243a] sm:mb-10 sm:text-4xl">
        Blog
        <span aria-hidden="true" className="mx-auto mt-4 block h-0.5 w-10 rounded-full bg-[#087638]" />
      </h2>

      <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <article key={story.title} className="overflow-hidden bg-white/95">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#e8eee8]">
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={`object-cover ${story.imageClass}`}
              />
            </div>
            <div className="pt-3">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#087638]">{story.category}</p>
              <h3 className="font-serif text-xl font-bold leading-tight text-[#15243a]">{story.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#40516a]">{story.excerpt}</p>
              <details className="group mt-3">
                <summary className="inline-flex cursor-pointer list-none items-center rounded-full border border-[#087638] px-4 py-2 text-xs font-medium text-[#15243a] transition-colors hover:bg-[#087638] hover:text-white [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read more</span>
                  <span className="hidden group-open:inline">Read less</span>
                </summary>
                <p className="mt-3 border-l-2 border-[#d6aa17] pl-3 text-sm leading-6 text-[#40516a]">{story.detail}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
