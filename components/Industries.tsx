"use client";

import { useState } from "react";

const tabs = ["Defense", "Aeronautics", "Space", "Automotive"];

const images: Record<string, string> = {
  Defense: "https://picsum.photos/seed/defense/1920/800",
  Aeronautics: "https://picsum.photos/seed/aero/1920/800",
  Space: "https://picsum.photos/seed/space/1920/800",
  Automotive: "https://picsum.photos/seed/auto/1920/800",
};

export default function Industries() {
  const [active, setActive] = useState("Defense");

  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="industries">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-2xl font-bold md:text-4xl">
          Industries:{" "}
          <span className="text-gray-400">
            {tabs.join(", ")}.
          </span>
        </h2>

        <div className="relative mt-8 aspect-[2.4/1] overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[active]}
            alt={active}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
        </div>

        <div className="mt-6 flex gap-6 border-b border-gray-500/30 pb-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                active === t
                  ? "border-b-2 border-white pb-1 text-white"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
