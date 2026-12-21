"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems, languages } from "@/data/navigation";

const navClasses = {
  bar: "flex h-[calc(92*var(--nav-unit))] items-center px-[calc(164*var(--nav-unit))] pl-[calc(90*var(--nav-unit))] text-[calc(13*var(--nav-unit))] text-[#15113a] [--nav-unit:calc(100cqw/1092)] max-[900px]:h-auto max-[900px]:flex-wrap max-[900px]:justify-between max-[900px]:px-5 max-[900px]:py-[14px] max-[900px]:text-[15px]",
  links: "ml-[calc(76*var(--nav-unit))] flex flex-1 items-center max-[900px]:m-0 max-[900px]:mt-[14px] max-[900px]:hidden max-[900px]:basis-full max-[900px]:flex-col max-[900px]:items-start max-[900px]:gap-[14px]",
  menu: "m-0 flex list-none gap-[calc(24*var(--nav-unit))] p-0 max-[900px]:flex-col max-[900px]:gap-[14px]",
};

const Chevron = () => (
  <svg
    className="w-[calc(10*var(--nav-unit))] shrink-0 max-[900px]:w-[10px]"
    viewBox="0 0 10 6"
    aria-hidden="true"
  >
    <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const language = languages[0];

  return (
    <header className="relative z-10 border-b border-[#b5b5b5] bg-white [container-type:inline-size]">
      <nav className={navClasses.bar}>
        <Link href="/" className="site-logo">
          <Image
            src="/images/logo.svg"
            alt="Raila Odinga"
            width={142}
            height={48}
            priority
            className="block h-auto w-[calc(142*var(--nav-unit))] max-[900px]:w-[142px]"
          />
        </Link>

        <button
          type="button"
          className="hidden cursor-pointer border-0 bg-transparent text-[26px] max-[900px]:block"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <div className={`${navClasses.links} ${open ? "max-[900px]:flex" : ""}`}>
          <ul className={navClasses.menu}>
            {navItems.map((item) => (
              <li key={item.label} className="group relative">
                <Link
                  href={item.href}
                  className={`flex items-center gap-[calc(6*var(--nav-unit))] whitespace-nowrap hover:text-[#137333] max-[900px]:gap-[6px] ${pathname === item.href ? "text-[#137333]" : ""}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  {item.children && <Chevron />}
                </Link>

                {item.children && (
                  <ul className="absolute left-0 top-full m-0 hidden min-w-40 list-none rounded-lg bg-white py-2 shadow-[0_8px_24px_rgb(0_0_0_/_0.12)] group-hover:block group-focus-within:block max-[900px]:static max-[900px]:block max-[900px]:py-1">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          className="block px-4 py-2 hover:bg-[#eef5ef] max-[900px]:px-3 max-[900px]:py-[6px]"
                          href={child.href}
                          onClick={() => setOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="ml-auto flex h-[calc(40*var(--nav-unit))] w-[calc(119*var(--nav-unit))] items-center gap-[calc(6*var(--nav-unit))] rounded-full border-0 bg-white px-[calc(10*var(--nav-unit))] pl-[calc(6*var(--nav-unit))] font-medium text-inherit shadow-[0_2px_10px_rgb(0_0_0_/_0.08)] max-[900px]:ml-0 max-[900px]:h-10 max-[900px]:w-auto max-[900px]:gap-2 max-[900px]:px-3 max-[900px]:pl-2"
          >
            <Image
              src={language.flag}
              alt=""
              width={26}
              height={26}
              className="h-[calc(26*var(--nav-unit))] w-[calc(26*var(--nav-unit))] rounded-full max-[900px]:h-[26px] max-[900px]:w-[26px]"
            />
            <span>{language.label}</span>
            <span className="ml-auto">
              <Chevron />
            </span>
          </button>

          <button
            type="button"
            className="ml-[calc(19*var(--nav-unit))] grid h-[calc(39*var(--nav-unit))] w-[calc(38*var(--nav-unit))] cursor-pointer place-items-center rounded-[calc(5*var(--nav-unit))] border-0 bg-[#dce9de] text-inherit max-[900px]:ml-0 max-[900px]:h-10 max-[900px]:w-10"
            aria-label="Search"
          >
            <svg className="w-[calc(13*var(--nav-unit))] max-[900px]:w-[15px]" viewBox="0 0 16 16" aria-hidden="true">
              <circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              <path d="M11 11l3.5 3.5" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
