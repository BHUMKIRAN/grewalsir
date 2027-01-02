import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import AboutValues from "@/components/about/AboutValues";
import AboutApproach from "@/components/about/AboutApproach";
import AboutMoments from "@/components/about/AboutMoments";
import AboutCta from "@/components/about/AboutCta";

export const metadata: Metadata = {
  title: "About | Harry Grewal",
  description:
    "Meet Harry Grewal, Green Party candidate for Wolverhampton City Council, and find out the values and approach behind the campaign.",
};

export default function AboutPage() {
  return (
    <main className="bg-[#f6f8f5]">
      <AboutHero />
      <AboutIntro />
      <AboutValues />
      <AboutApproach />
      <AboutMoments />
      <AboutCta />
    </main>
  );
}
