import type { Metadata } from "next";
import PrioritiesHero from "@/components/priorities/PrioritiesHero";
import PrioritiesIntro from "@/components/priorities/PrioritiesIntro";
import PrioritiesThemes from "@/components/priorities/PrioritiesThemes";
import PrioritiesCta from "@/components/priorities/PrioritiesCta";

export const metadata: Metadata = {
  title: "Priorities | Harry Grewal",
  description:
    "Harry Grewal's priorities for Wolverhampton: safer and cleaner neighbourhoods, opportunity and support for residents, and reliable local services.",
};

export default function PrioritiesPage() {
  return (
    <main className="bg-[#f6f8f5]">
      <PrioritiesHero />
      <PrioritiesIntro />
      <PrioritiesThemes />
      <PrioritiesCta />
    </main>
  );
}
