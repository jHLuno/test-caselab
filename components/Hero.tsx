export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-dark">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, rgba(13,13,13,0.55) 0%, rgba(13,13,13,0.15) 35%, rgba(13,13,13,0.9) 100%), url('https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=2400&q=80')",
        }}
      />

      {/* Right-aligned tagline (mid-right) */}
      <div className="absolute right-6 top-[42%] z-10 max-w-sm md:right-12 lg:right-16">
        <p className="text-sm font-semibold leading-snug text-white md:text-base">
          The only composite manufacturer in the world delivering steered fiber
          composites at scale.
        </p>
        <p className="mt-3 text-sm leading-snug text-gray-300 md:text-base">
          Unlocking design and performance never thought possible.
        </p>
      </div>

      {/* Bottom-left big headline */}
      <div className="absolute bottom-10 left-6 z-10 lg:bottom-14 lg:left-12">
        <h1 className="text-5xl font-bold leading-[0.95] tracking-tight text-white md:text-7xl lg:text-[88px]">
          Engineer
          <br />
          Without Limits
          <sup className="text-2xl md:text-3xl lg:text-4xl">&#8482;</sup>
        </h1>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 right-6 z-10 flex flex-col items-center gap-2 text-gray-400">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          Scroll
        </span>
        <span className="block h-8 w-px bg-gray-500" />
      </div>
    </section>
  );
}
