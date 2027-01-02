import type { Metadata } from "next";
import WhyHero from "@/components/why-harry/WhyHero";
import WhyReasons from "@/components/why-harry/WhyReasons";
import WhyCommitments from "@/components/why-harry/WhyCommitments";
import WhyQuestions from "@/components/why-harry/WhyQuestions";
import WhyCta from "@/components/why-harry/WhyCta";

export const metadata: Metadata = {
  title: "Why Harry? | Harry Grewal",
  description:
    "Why vote for Harry Grewal, Green Party candidate for Wolverhampton City Council, and what residents can expect from him as a councillor.",
};

export default function WhyHarryPage() {
  return (
    <main className="bg-[#f6f8f5]">
      <WhyHero />
      <WhyReasons />
      <WhyCommitments />
      <WhyQuestions />
      <WhyCta />
    </main>
  );
}
