import Image from "next/image";

const galleryImages = [
  { src: "/galllery1.jpeg", alt: "Local candidate with Hana Spencer MP during a visit to Wolverhampton" },
  { src: "/gallery2.jpeg", alt: "Residents gathered at a local campaign event" },
  { src: "/gallery3.jpeg", alt: "A candidate greeting a local resident" },
  { src: "/gallery4.jpeg", alt: "A candidate with a local campaign supporter" },
  { src: "/gallery5.jpeg", alt: "A candidate meeting residents at a community event" },
  { src: "/gallery6.jpeg", alt: "A candidate with a community member at a campaign event" },
  { src: "/gallery7.jpeg", alt: "Campaign poster for a local ward election" },
];

export default function Gallery() {
  return (
    <section aria-labelledby="gallery-heading" className="relative isolate overflow-hidden bg-white px-5 py-10 sm:px-8 sm:py-12 [container-type:inline-size]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(164deg,transparent_0_65%,#f5f8f3_65.2%_67%,transparent_67.2%),linear-gradient(15deg,transparent_0_83%,#f6f8f3_83.2%_85%,transparent_85.2%)]" />
      <h2 id="gallery-heading" className="mb-7 text-center font-serif text-3xl font-bold tracking-tight text-[#15243a] sm:mb-9 sm:text-4xl">
        Gallery
      </h2>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 sm:gap-1.5 lg:grid-cols-4">
        {galleryImages.map((image, index) => (
          <figure key={image.src} className={`relative m-0 aspect-[4/3] overflow-hidden bg-[#e9eee9] ${index === 6 ? "lg:col-span-2" : ""}`}>
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
