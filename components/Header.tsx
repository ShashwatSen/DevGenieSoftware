"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, nav } from "../content/site";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const close = () => setOpen(null);
  const active = (slug: string) => path === `/${slug}`;

  const links = (items: (typeof nav)[number]["links"]) =>
    items.map(([slug, label]) => (
      <Link
        key={slug}
        href={`/${slug}`}
        onClick={close}
        aria-current={active(slug) ? "page" : undefined}
        className="flex min-h-11 items-center rounded-xl px-3 text-sm hover:bg-blue-500/10 aria-[current=page]:bg-blue-600 aria-[current=page]:text-white"
      >
        {label}
      </Link>
    ));

  return (
    <header
      className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl dark:border-white/10 dark:bg-[#071029]/85"
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) =>
        !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && close()
      }
    >
      <div className="wrap flex items-center gap-3 py-2">
        <Link
          href="/"
          onClick={close}
          className="mr-auto flex items-center gap-3 font-display font-bold"
        >
          <Image
            src="/logo.png"
            alt=""
            width={40}
            height={40}
            className="rounded-lg"
          />
          {company.name}
        </Link>
        <nav aria-label="Main" className="hidden gap-1 lg:flex">
          {nav.map((g) => (
            <div key={g.title} className="relative">
              <button
                type="button"
                aria-expanded={open === g.title}
                onClick={() => setOpen(open === g.title ? null : g.title)}
                className={`min-h-11 rounded-full px-4 font-medium hover:bg-blue-500/10 ${open === g.title || g.links.some(([s]) => active(s)) ? "bg-blue-500/10 text-blue-700 dark:text-blue-300" : ""}`}
              >
                {g.title}{" "}
                <span aria-hidden className="text-xs">
                  ▾
                </span>
              </button>
              {open === g.title && (
                <div
                  className={`absolute right-0 top-14 grid rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl dark:border-white/10 dark:bg-[#0d1a3d] ${g.links.length > 7 ? "w-[30rem] grid-cols-2" : "w-64"}`}
                >
                  {links(g.links)}
                </div>
              )}
            </div>
          ))}
        </nav>
        <ThemeToggle />
        <Link
          href="/contact"
          onClick={close}
          className="btn hidden sm:inline-flex"
        >
          Get a quote
        </Link>
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open !== null}
          onClick={() => setOpen(open ? null : "menu")}
          className="grid size-11 place-items-center text-2xl lg:hidden"
        >
          <span aria-hidden>{open ? "✕" : "☰"}</span>
        </button>
      </div>
      {open && (
        <nav
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-b border-slate-200 bg-white p-5 lg:hidden dark:border-white/10 dark:bg-[#0d1a3d]"
        >
          {nav.map((g) => (
            <details
              key={g.title}
              className="border-b border-slate-200 dark:border-white/10"
            >
              <summary className="flex min-h-12 cursor-pointer items-center font-display font-bold">
                {g.title}
              </summary>
              <div className="pb-2">{links(g.links)}</div>
            </details>
          ))}
          <Link href="/contact" onClick={close} className="btn mt-4 w-full">
            Get a quote
          </Link>
        </nav>
      )}
    </header>
  );
}
