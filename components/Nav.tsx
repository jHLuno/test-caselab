"use client";

import { useState } from "react";

const links = [
  { label: "Solutions", href: "#solutions" },
  { label: "Tech", href: "#tech" },
  { label: "Industries", href: "#industries" },
  { label: "The Company", href: "#company" },
];

function Wordmark() {
  return (
    <span className="flex items-center gap-2 text-white">
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx="16"
            cy="16"
            rx={3 + i * 2.4}
            ry="13"
            transform={`rotate(${i * 18} 16 16)`}
          />
        ))}
      </svg>
      <span className="font-bold tracking-[0.18em] text-[15px]">ICOMAT</span>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 bg-dark/70 backdrop-blur-md lg:px-10">
        <a href="#" aria-label="ICOMAT — Back home">
          <Wordmark />
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-gray-300 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full border border-white/20 bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-dark transition-colors hover:bg-gray-300"
          >
            Build w/ Icomat
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white md:hidden"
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
            className="rounded-full bg-white px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-dark"
          >
            Build w/ Icomat
          </a>
        </div>
      )}
    </>
  );
}
