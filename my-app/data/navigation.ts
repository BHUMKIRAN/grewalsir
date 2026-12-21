export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Vision",
    href: "/vision",
    children: [
      { label: "Our Vision", href: "/vision" },
      { label: "Mission", href: "/vision/mission" },
    ],
  },
  { label: "Priorities", href: "/priorities" },
  { label: "Why Harry?", href: "/why-harry" },
  {
    label: "Media",
    href: "/media",
    children: [
      { label: "News", href: "/media/news" },
      { label: "Gallery", href: "/media/gallery" },
    ],
  },
];

export const languages = [{ code: "en", label: "English", flag: "/images/flag-us.svg" }];
