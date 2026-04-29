export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col justify-end bg-dark-alt px-6 pb-24 pt-32 lg:flex-row lg:items-end lg:justify-between lg:px-12">
      {/* Background image placeholder */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: "url('https://picsum.photos/seed/hero/1920/1080')",
        }}
      />

      <div className="relative z-10 max-w-2xl">
        <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
          Engineer Without{" "}
          <em className="not-italic text-gray-400">Limits</em>
          <sup className="text-lg">&#8482;</sup>
        </h1>
      </div>

      <div className="relative z-10 mt-8 max-w-md lg:mt-0">
        <p className="text-base leading-relaxed text-gray-400 md:text-lg">
          Pioneering advanced manufacturing solutions — from structural design
          to finished production parts — in a single integrated system.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <div className="h-10 w-px animate-pulse bg-gray-500" />
      </div>
    </section>
  );
}
