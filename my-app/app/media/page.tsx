import type { Metadata } from "next";
import MediaContent from "@/components/MediaContent";

export const metadata: Metadata = {
  title: "Media | Harry Grewal",
  description: "News, community stories, galleries and videos from Harry Grewal in Wolverhampton.",
};

export default function MediaPage() {
  return <MediaContent />;
}
