"use client";

import { useState } from "react";

type Industry = {
  name: string;
  image: string;
  caption: string;
};

const industries: Industry[] = [
  {
    name: "Defense",
    image: "https://picsum.photos/seed/icomat-defense/1920/900",
    caption:
      "Mission-critical structures with the lightest weight and the highest reliability.",
  },
  {
    name: "Aeronautics",
    image: "https://picsum.photos/seed/icomat-aero/1920/900",
    caption:
      "Aerostructures engineered for efficiency, range, and high-rate production.",
  },
  {
    name: "Space",
    image: "https://picsum.photos/seed/icomat-space/1920/900",
    caption:
      "Lightweight, high-stiffness structures for launch and orbital systems.",
  },
  {
    name: "Automotive",
    image: "https://picsum.photos/seed/icomat-auto/1920/900",
    caption:
      "Series-production composite parts at speeds traditional methods can't reach.",
  },
];

export default function Industries() {
  const [active, setActive] = useState<string>("Defense");
  const current = industries.find((i) => i.name === active) ?? industries[0];

  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="industries">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-md">
          <div className="relative aspect-[2.4/1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.image}
              alt={current.name}
              className="h-full w-full object-cover transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 max-w-xl">
              <p className="text-base font-semibold text-white md:text-lg">
                {current.caption}
              </p>
            </div>
          </div>

          {/* Tab bar */}
          <div className="flex border-t border-white/10 bg-dark-alt">
            {industries.map((i) => (
              <button
                key={i.name}
                onClick={() => setActive(i.name)}
                className={`relative flex-1 px-4 py-4 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  active === i.name
                    ? "text-white"
                    : "text-gray-500 hover:text-gray-300"
                }`}
              >
                {i.name}
                {active === i.name && (
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-white" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
