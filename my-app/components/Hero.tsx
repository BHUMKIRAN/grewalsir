import Image from "next/image";
import { heroData } from "@/data/hero";

const heroClasses = {
  frame: "relative aspect-[1092/636] w-full overflow-hidden bg-[#f3f3f1] [--hero-unit:calc(100cqw/1092)] max-[700px]:flex max-[700px]:aspect-auto max-[700px]:flex-col max-[700px]:items-center max-[700px]:px-5 max-[700px]:pt-8 max-[700px]:text-center",
  portrait: "absolute bottom-0 left-[calc(40*var(--hero-unit))] h-auto w-[calc(380*var(--hero-unit))] max-[700px]:relative max-[700px]:order-1 max-[700px]:inset-auto max-[700px]:w-[85%]",
  title: "absolute left-[calc(765*var(--hero-unit))] top-[calc(227*var(--hero-unit))] m-0 whitespace-nowrap [font-family:var(--font-condensed),Arial_Narrow,sans-serif] text-[calc(28*var(--hero-unit))] font-bold leading-[calc(35*var(--hero-unit))] text-[#111] max-[700px]:relative max-[700px]:inset-auto max-[700px]:text-[26px] max-[700px]:leading-8",
  tagline: "absolute left-[calc(728*var(--hero-unit))] top-[calc(508*var(--hero-unit))] m-0 whitespace-nowrap [font-family:var(--font-script),cursive] text-[calc(29*var(--hero-unit))] text-[#111] max-[700px]:relative max-[700px]:inset-auto max-[700px]:my-4 max-[700px]:text-[26px]",
  contact: "fixed bottom-5 right-5 z-20 flex h-[104px] w-[104px] cursor-pointer flex-col items-center justify-end overflow-hidden rounded-full border-4 border-white bg-[radial-gradient(circle_at_50%_30%,#35b44a,#0b6b25)] p-0 font-semibold text-white shadow-[0_4px_18px_rgb(0_0_0_/_0.3)] max-[700px]:h-[84px] max-[700px]:w-[84px]",
};

export default function Hero() {
  const { images, titleDark, titleGreen, tagline } = heroData;

  return (
    <section className="pt-[calc(100cqw*17/1092)] [container-type:inline-size]">
      <div className={heroClasses.frame}>
        <Image src={images.background} alt="" fill priority className="absolute object-cover" />
        <div className="absolute inset-y-0 left-0 w-[calc(218*var(--hero-unit))] bg-[linear-gradient(90deg,#04691f,#12822f)] max-[700px]:inset-auto max-[700px]:bottom-0 max-[700px]:left-0 max-[700px]:top-auto max-[700px]:h-[220px] max-[700px]:w-full" />
        <div className="absolute inset-y-0 left-0 w-[calc(9*var(--hero-unit))] bg-[repeating-linear-gradient(160deg,#d62828_0_10px,#fcbf49_10px_18px,#111_18px_24px,#1d8a99_24px_34px,#f77f00_34px_42px)]" />
        <div className="absolute left-[calc(498*var(--hero-unit))] right-0 top-0 h-[calc(9*var(--hero-unit))] rounded-bl-[calc(12*var(--hero-unit))] bg-[linear-gradient(90deg,#d8ac0c,#8f7a0a)]" />

        <Image
          src={images.portrait}
          alt=""
          width={980}
          height={1080}
          priority
          className={heroClasses.portrait}
        />

        <div className="absolute left-[calc(900*var(--hero-unit))] top-[calc(10*var(--hero-unit))] flex gap-[calc(9*var(--hero-unit))] max-[700px]:hidden">
          <span className="w-[calc(2*var(--hero-unit))] bg-[linear-gradient(#0a8a3a_33%,#c1272d_33%_66%,#111_66%)]" />
          <Image
            src={images.party}
            alt="partyflag"
            width={980}
            height={1080}
            className="h-[calc(59*var(--hero-unit))] w-[calc(88*var(--hero-unit))] [clip-path:polygon(11%_2.5%,90%_2.5%,90%_96%,50%_84%,11%_96%)]"
          />
        </div>

        <Image
          src={images.signature}
          alt="Raila Odinga, EGH"
          width={306}
          height={213}
          className="absolute left-[calc(404*var(--hero-unit))] top-[calc(207*var(--hero-unit))] h-auto w-[calc(306*var(--hero-unit))] max-[700px]:relative max-[700px]:inset-auto max-[700px]:w-[75%]"
        />
        <span className="absolute left-[calc(741*var(--hero-unit))] top-[calc(215*var(--hero-unit))] h-[calc(205*var(--hero-unit))] w-[calc(4*var(--hero-unit))] bg-[linear-gradient(#111_0_31.7%,transparent_31.7%_34%,#c1272d_34%_65.8%,transparent_65.8%_68.3%,#0a8a3a_68.3%)] max-[700px]:hidden" />

        <h1 className={heroClasses.title}>
          {titleDark.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
          {titleGreen.map((line) => (
            <span key={line} className="block text-[#0d7a32]">{line}</span>
          ))}
        </h1>

        <p className={heroClasses.tagline}>
          {tagline}
        </p>
        <div className="absolute bottom-0 left-[calc(498*var(--hero-unit))] right-0 h-[calc(9*var(--hero-unit))] rounded-tl-[calc(12*var(--hero-unit))] bg-[linear-gradient(90deg,#d8ac0c,#8f7a0a)]" />
      </div>

      <button
        type="button"
        className={heroClasses.contact}
      >
        <Image src={images.messageAvatar} alt="" width={60} height={66} className="max-[700px]:w-[42px]" />
      </button>
    </section>
  );
}
