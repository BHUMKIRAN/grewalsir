"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navItems } from "@/data/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 shadow-[0_2px_12px_rgb(15_23_42_/_0.04)] backdrop-blur">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-[76px] max-w-7xl flex-wrap items-center justify-between gap-x-8 px-5 py-3 sm:px-8 lg:px-10">
        <Link href="/" className="shrink-0 font-serif text-[21px] font-bold leading-none tracking-tight text-[#15243a] sm:text-2xl">
          Harry Grewal
          <span className="mt-1 block font-sans text-[9px] font-semibold tracking-[0.22em] text-[#087638] sm:text-[10px]">LEADERSHIP · SERVICE · UNITY</span>
        </Link>

        <button
          type="button"
          className="grid size-11 place-items-center rounded-md border border-slate-200 text-[#15243a] hover:bg-[#f3f8f4] lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-2xl leading-none" aria-hidden="true">{open ? "×" : "☰"}</span>
        </button>

        <div id="primary-navigation" className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pb-2 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-end lg:gap-7 lg:pb-0`}>
          <ul className="m-0 flex list-none flex-col gap-1 p-0 lg:flex-row lg:items-center lg:gap-6">
            {navItems.map((item) => {
              const active = pathname === item.href || item.children?.some((child) => pathname === child.href);
              return (
                <li key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 rounded px-2 py-2 text-sm font-medium transition-colors hover:text-[#087638] lg:px-0 ${active ? "text-[#087638]" : "text-[#263449]"}`}
                  >
                    {item.label}
                    {item.children && <span className="text-xs" aria-hidden="true">⌄</span>}
                  </Link>
                  {item.children && (
                    <ul className="m-0 list-none border-l border-[#dce9de] py-1 pl-3 lg:absolute lg:left-0 lg:top-full lg:hidden lg:min-w-44 lg:rounded-lg lg:border lg:border-slate-100 lg:bg-white lg:p-2 lg:shadow-lg lg:group-hover:block lg:group-focus-within:block">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} onClick={() => setOpen(false)} className="block rounded px-3 py-2 text-sm text-[#263449] hover:bg-[#f1f7f2] hover:text-[#087638]">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
