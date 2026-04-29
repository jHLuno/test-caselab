export default function VideoSection() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-dark">
      <button className="group flex items-center gap-3 rounded-full bg-dark-alt px-6 py-3 transition-colors hover:bg-dark-card">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-dark">
          <svg
            className="ml-0.5 h-4 w-4"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-gray-400 group-hover:text-white">
          Inside a Diagnostic Session (2:35)
        </span>
      </button>
    </section>
  );
}
