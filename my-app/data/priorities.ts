export type PriorityTheme = "places" | "people" | "council";

export type Priority = {
  title: string;
  theme: PriorityTheme;
  description: string;
};

// Shown on both the home page and the /priorities page.
export const priorities: Priority[] = [
  {
    title: "Safer Neighbourhoods",
    theme: "places",
    description:
      "Everyone deserves to feel safe where they live. I will listen to residents’ concerns and work with the council, police, and community organisations to support safer streets and stronger neighbourhoods.",
  },
  {
    title: "Clean and Welcoming Streets",
    theme: "places",
    description:
      "Well cared-for public spaces help people take pride in their area. I will champion cleaner streets, well-maintained parks, and a prompt response to fly-tipping and other local environmental problems.",
  },
  {
    title: "Opportunities for Young People",
    theme: "people",
    description:
      "Young people should have the support and opportunities to shape their futures. I will promote access to skills, positive activities, and pathways into training and work across Wolverhampton.",
  },
  {
    title: "Support for Families and Older Residents",
    theme: "people",
    description:
      "Residents should be able to find the help they need at every stage of life. I will listen to families, carers, and older people and advocate for accessible, joined-up local support.",
  },
  {
    title: "A Cleaner, Greener City",
    theme: "places",
    description:
      "A greener Wolverhampton means healthier places to live. I will support cleaner air, greener public spaces, and practical steps that make it easier for communities to care for their local environment.",
  },
  {
    title: "Reliable Local Services",
    theme: "council",
    description:
      "Council services affect people every day. I will listen when services fall short, raise residents’ concerns, and press for clear communication and fair access to the support people need.",
  },
  {
    title: "A Strong Local Economy",
    theme: "people",
    description:
      "Independent shops and local employers are vital to our communities. I will back efforts to support Wolverhampton’s high streets, encourage local enterprise, and connect residents with skills and job opportunities.",
  },
  {
    title: "A Stronger Community Voice",
    theme: "council",
    description:
      "Good local decisions start with listening. I will make time for residents, work with community groups, and keep people informed about the issues they raise and the action being taken.",
  },
];
