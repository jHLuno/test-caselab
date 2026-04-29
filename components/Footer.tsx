const navLinks = [
  { label: "Home", href: "#" },
  { label: "Method", href: "#tech" },
  { label: "Services", href: "#solutions" },
  { label: "Sectors", href: "#industries" },
  { label: "About", href: "#company" },
  { label: "Contact", href: "#contact" },
];

const subLinks = [
  { label: "Cases", href: "#" },
  { label: "Notes", href: "#" },
  { label: "Press", href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dark-alt" id="contact">
      {/* Decorative diagonal lines */}
      <div className="absolute inset-0 opacity-5">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="lines"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="40"
                x2="40"
                y2="0"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#lines)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16 lg:px-12">
        {/* Top row */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Logo/abstract mark placeholder */}
          <div className="flex h-16 w-16 items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="h-full w-full text-white opacity-60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <ellipse
                  key={i}
                  cx="32"
                  cy="32"
                  rx={8 + i * 4}
                  ry={28}
                  transform={`rotate(${i * 12} 32 32)`}
                />
              ))}
            </svg>
          </div>

          <span className="text-4xl font-bold tracking-wider text-white md:text-6xl">
            CASE&nbsp;LAB
          </span>
        </div>

        {/* Contact block */}
        <div className="mt-12 grid gap-8 text-sm text-gray-400 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500">
              Contact
            </p>
            <a
              href="mailto:hello@caselab.kz"
              className="mt-2 block text-white hover:underline"
            >
              hello@caselab.kz
            </a>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500">
              Office
            </p>
            <p className="mt-2 text-white">Almaty, Kazakhstan</p>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-gray-500">
              Founded
            </p>
            <p className="mt-2 text-white">2024</p>
          </div>
        </div>

        {/* Nav links */}
        <div className="mt-12 flex flex-wrap gap-6">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-gray-400 transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Sub-links */}
        <div className="mt-4 flex flex-wrap gap-6">
          {subLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="font-mono text-xs uppercase tracking-widest text-gray-500 transition-colors hover:text-gray-300"
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-gray-500/20 px-6 py-6 lg:px-12">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Diagnose. Decide. Grow.<sup>&trade;</sup>
            </p>
            <p className="mt-1 text-xs text-gray-500">
              &copy;{new Date().getFullYear()} Case Lab. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Legal links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="font-mono text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300"
              >
                Terms
              </a>
              <a
                href="#"
                className="font-mono text-xs uppercase tracking-widest text-gray-500 hover:text-gray-300"
              >
                Privacy
              </a>
            </div>

            {/* Social icons */}
            <div className="flex gap-3">
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="#" aria-label="X" className="text-gray-400 hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" aria-label="YouTube" className="text-gray-400 hover:text-white">
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
