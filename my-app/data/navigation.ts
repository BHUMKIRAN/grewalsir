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

  },
  { label: "Priorities", href: "/priorities" },
  { label: "Why Harry?", href: "/why-harry" },
  { label: "Contact", href: "/contact" },
  {
    label: "Media",
    href: "/media",

  },
];


