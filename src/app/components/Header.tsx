"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#playground", label: "Playground" },
  { href: "#templates", label: "Templates" },
  { href: "#workflow", label: "Workflow" },
  { href: "#resources", label: "Resources" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-semibold">
            TP
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">TDL Studio</p>
            <p className="text-sm text-slate-500">
              Build performant Tally Prime extensions
            </p>
          </div>
        </div>
        <nav className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setOpen((prev) => !prev)}
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary hover:text-primary md:hidden"
          aria-label="Toggle navigation"
        >
          <span className="text-xl">{open ? "×" : "≡"}</span>
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-600 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="transition hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
