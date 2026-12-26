import Image from "next/image";
import { heroData } from "@/data/hero";

export default function Hero() {
  const { images, titleDark, titleGreen, tagline } = heroData;
  return (
    <section className="relative isolate overflow-hidden bg-[#f5f7f3]">
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_18%,#e6f0e7_0_18%,transparent_18.2%),linear-gradient(125deg,transparent_0_68%,#edf2e9_68.2%_84%,transparent_84.2%)]" />
      <div className="mx-auto grid min-h-[540px] max-w-7xl items-center gap-5 px-5 pt-8 sm:px-8 md:grid-cols-[0.95fr_1.05fr] md:gap-10 md:pt-0 lg:min-h-[620px] lg:px-10">
        <div className="relative order-2 mx-auto flex h-[340px] w-full max-w-[440px] items-end justify-center overflow-hidden bg-[#e6ede4] sm:h-[420px] md:order-1 md:h-[500px] md:max-w-none lg:h-[570px]">
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-3 w-full bg-[linear-gradient(90deg,#087638_0_33%,#d6aa17_33%_66%,#bf3035_66%)]" />
          <Image src={images.portrait} alt="Harry Grewal" width={1094} height={1437} priority sizes="(max-width: 767px) 90vw, 45vw" className="relative z-10 h-full w-full object-contain object-bottom" />
        </div>
        <div className="order-1 py-5 text-center md:order-2 md:py-16 md:text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#d5e4d7] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#087638] sm:text-sm">

            Leadership for a stronger community
          </p>
          <h1 className="m-0 [font-family:var(--font-condensed),Arial_Narrow,sans-serif] text-3xl font-bold leading-[1.08] tracking-tight text-[#15243a] sm:text-4xl lg:text-5xl xl:text-[56px]">
            {titleDark.map((line) => <span key={line} className="block">{line}</span>)}
            {titleGreen.map((line) => <span key={line} className="block text-[#087638]">{line}</span>)}
          </h1>
          <p className="mt-5 font-[family-name:var(--font-script)] text-3xl text-[#263449] sm:text-4xl md:mt-7">{tagline}</p>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#d6aa17] md:mx-0" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
