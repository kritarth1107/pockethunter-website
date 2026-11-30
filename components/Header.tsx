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

function active(path: string, href: string) {
  if (href === "/hardware/") return path.startsWith("/hardware");
  return path === href;
}

export function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 h-14 bg-zinc-950/60 p-0 backdrop-blur">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between p-2">
        <div className="flex min-w-0 items-center">
          <Link
            href="/"
            title="PocketHunter"
            className="relative mr-6 flex items-center space-x-2 text-white"
            onClick={() => setOpen(false)}
          >
            <img src="/brand/icon.png" alt="" width={24} height={24} className="mark" />
            <span className="text-lg font-semibold tracking-tight">PocketHunter</span>
          </Link>
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary">
            {LINKS.map(([href, label]) => {
              const on = active(path, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className={`text-sm font-medium tracking-tight transition-colors ${on ? "text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="hidden lg:block">
          <a
            href={REPO}
            className="inline-flex h-8 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium tracking-tight text-zinc-950 transition-colors hover:bg-white/90"
          >
            GitHub
          </a>
        </div>
        <div className="mt-2 block cursor-pointer lg:hidden">
          <button
            type="button"
            className="text-2xl leading-none text-white"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg stroke="currentColor" fill="currentColor" viewBox="0 0 512 512" height="1em" width="1em" aria-hidden>
                <path d="M289.94 256l95-95A24 24 0 00351 127l-95 95-95-95a24 24 0 00-34 34l95 95-95 95a24 24 0 1034 34l95-95 95 95a24 24 0 0034-34z" />
              </svg>
            ) : (
              <svg stroke="currentColor" fill="currentColor" viewBox="0 0 512 512" height="1em" width="1em" aria-hidden>
                <path d="M64 384h384v-42.67H64zm0-106.67h384v-42.66H64zM64 128v42.67h384V128z" />
              </svg>
            )}
          </button>
        </div>
      </div>
      {open ? (
        <div id="site-nav" className="absolute inset-x-0 top-14 border-b border-white/10 bg-zinc-950/95 backdrop-blur lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 p-2" aria-label="Primary">
            {LINKS.map(([href, label]) => {
              const on = active(path, href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={on ? "page" : undefined}
                  className={`flex min-h-11 items-center px-2 text-sm font-medium tracking-tight ${on ? "text-white" : "text-zinc-400"}`}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
            <a
              href={REPO}
              className="mt-1 inline-flex h-8 items-center justify-center rounded-lg bg-white px-4 text-sm font-medium tracking-tight text-zinc-950"
            >
              GitHub
            </a>
          </nav>
        </div>
      ) : null}
      <hr className="absolute bottom-0 w-full border-0 border-t border-white/10" />
    </header>
  );
}
