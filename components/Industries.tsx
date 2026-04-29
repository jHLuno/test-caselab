"use client";

import { useState } from "react";

const tabs = ["Tech", "Mobility", "Consumer", "B2B"];

const images: Record<string, string> = {
  Tech: "https://picsum.photos/seed/tech/1920/800",
  Mobility: "https://picsum.photos/seed/mobility/1920/800",
  Consumer: "https://picsum.photos/seed/consumer/1920/800",
  B2B: "https://picsum.photos/seed/b2b/1920/800",
};

const blurbs: Record<string, string> = {
  Tech: "Software, fintech, marketplaces, and platform businesses navigating a positioning rewrite.",
  Mobility:
    "Operators and category builders in transport, logistics, and on-demand mobility.",
  Consumer:
    "Local consumer brands &mdash; food, retail, services &mdash; sharpening the offer for the next stage.",
  B2B: "Industrial, services, and enterprise sellers translating a strong product into a clearer go-to-market.",
};

export default function Industries() {
  const [active, setActive] = useState<keyof typeof images>("Tech");

  return (
    <section className="bg-dark px-6 py-24 lg:px-12" id="industries">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-4 text-2xl font-bold md:text-4xl">
          Sectors we work with:{" "}
          <span className="text-gray-400">{tabs.join(", ")}.</span>
        </h2>

        <div className="relative mt-8 aspect-[2.4/1] overflow-hidden rounded-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[active]}
            alt={active}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark/90 to-transparent p-6 lg:p-10">
            <p
              className="max-w-2xl text-sm leading-relaxed text-gray-200 md:text-base"
              dangerouslySetInnerHTML={{ __html: blurbs[active] }}
            />
          </div>
        </div>

        <div className="mt-6 flex gap-6 border-b border-gray-500/30 pb-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t as keyof typeof images)}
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
