import type { PriorityTheme } from "@/data/priorities";

export const themes: { id: PriorityTheme; label: string; title: string; text: string }[] = [
  {
    id: "places",
    label: "Our neighbourhoods",
    title: "Places we can be proud of.",
    text: "Streets, parks and public spaces that feel safe, clean and cared for.",
  },
  {
    id: "people",
    label: "Our people",
    title: "Support and opportunity for all.",
    text: "Help for residents at every stage of life, and a local economy that works for them.",
  },
  {
    id: "council",
    label: "Our council",
    title: "Services that listen and respond.",
    text: "Dependable services, clear communication and a real say for residents.",
  },
];
