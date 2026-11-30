"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { REPO } from "@/lib/site";

const LINKS = [
  ["/how-it-works/", "How it works"],
  ["/hardware/", "Hardware"],
  ["/build/", "Build"],
  ["/software/", "Software"],
  ["/getting-started/", "Start"],
  ["/faq/", "FAQ"],
];

export function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-white/10 bg-zinc-950/70 backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-6xl items-center gap-3 px-4 lg:px-6">
        <Link href="/" className="flex items-center gap-2 text-white" onClick={() => setOpen(false)}>
          <img src="/brand/icon.png" alt="" width={22} height={22} className="size-[22px]" />
          <span className="text-[17px] font-semibold tracking-tight">PocketHunter</span>
        </Link>
        <nav className="ml-auto hidden items-center gap-0.5 lg:flex" aria-label="Primary">
          {LINKS.map(([href, label]) => {
            const on = href === "/hardware/" ? path.startsWith("/hardware") : path === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={on ? "page" : undefined}
                className={`rounded-md px-2.5 py-1.5 text-sm ${on ? "text-white" : "text-zinc-400 hover:text-white"}`}
              >
                {label}
              </Link>
            );
          })}
          <a
            href={REPO}
            className="ml-2 inline-flex h-8 items-center rounded-lg bg-white px-3 text-sm font-medium text-zinc-950"
          >
            GitHub
          </a>
        </nav>
        <button
          type="button"
          className="ml-auto inline-flex h-9 items-center rounded-lg border border-white/15 px-3 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <nav
          id="site-nav"
          aria-label="Primary"
          className="absolute inset-x-0 top-14 border-b border-white/10 bg-zinc-950 px-4 py-3 lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {LINKS.map(([href, label]) => {
              const on = href === "/hardware/" ? path.startsWith("/hardware") : path === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className="flex min-h-11 items-center text-sm text-zinc-200"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
            <a href={REPO} className="flex min-h-11 items-center text-sm text-white">
              GitHub
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
