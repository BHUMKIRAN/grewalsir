import Image from "next/image";

export default function Vision() {
  return (
    <section className="relative isolate overflow-hidden bg-white px-5 py-8 text-[#364152] sm:px-8 sm:py-10 [container-type:inline-size]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(132deg,transparent_0_18%,#f4f7f0_18.2%_19.5%,transparent_19.7%_37%,#f4f7f0_37.2%_38.5%,transparent_38.7%),linear-gradient(16deg,transparent_0_65%,#f5f7f2_65.2%_67%,transparent_67.2%)]" />
      <h2 className="mb-5 text-center font-serif text-3xl font-bold leading-tight tracking-tight text-[#15243a] sm:text-4xl">
        My Vision for Wolverhampton
      </h2>
      <div className="mx-auto grid max-w-4xl items-center gap-6 md:grid-cols-[minmax(250px,0.9fr)_1.1fr] md:gap-8">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-xl border border-[#e2e8e3] bg-[#f3f6f2] shadow-[0_12px_32px_rgb(21_36_58_/_0.10)]">
          <Image src="/vision.jpeg" alt="Harry Grewal" fill sizes="(max-width: 768px) 90vw, 380px" className="object-cover object-center" />
        </div>
        <div className="text-sm leading-6">
          <div className="mb-7 flex items-center gap-3 font-semibold text-[#247643]">
            <span>Follow Harry:</span>
            <a href="https://www.facebook.com/" aria-label="Facebook" className="text-slate-700 hover:text-[#247643]">f</a>
            <a href="https://www.instagram.com/" aria-label="Instagram" className="text-slate-700 hover:text-[#247643]">◎</a>
            <a href="https://x.com/" aria-label="X" className="text-slate-700 hover:text-[#247643]">𝕏</a>
          </div>
          <p>
            I believe Wolverhampton is strongest when every neighbourhood has a voice
            and every resident has the chance to thrive. As a candidate for Wolverhampton
            City Council, I want to listen to local people, understand the issues they
            face, and work with residents and community groups for practical progress.
            My focus is on safer streets, better opportunities for young people, support
            for local businesses, and dependable services for people across our city.
          </p>
          <p className="mt-4 text-slate-500">Listening locally. Working for Wolverhampton.</p>
        </div>
      </div>
    </section>
  );
}
