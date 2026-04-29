"use client";

import { useState } from "react";

const links = [
  { label: "Method", href: "#tech" },
  { label: "Services", href: "#solutions" },
  { label: "Sectors", href: "#industries" },
  { label: "About", href: "#company" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-dark/80 backdrop-blur-md lg:px-12">
        <a href="#" className="text-xl font-bold tracking-wider text-white">
          CASE&nbsp;LAB
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm font-medium uppercase tracking-widest text-gray-300 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-dark transition-colors hover:bg-gray-300"
          >
            Book a Diagnostic
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="text-sm font-medium uppercase tracking-widest text-white md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-dark/95 backdrop-blur-md md:hidden">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-2xl font-semibold uppercase tracking-widest text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="rounded-full bg-white px-6 py-3 text-base font-semibold text-dark"
          >
            Book a Diagnostic
          </a>
        </div>
      )}
    </>
  );
}
