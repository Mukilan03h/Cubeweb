import Link from "next/link";
import Logo from "./logo";

const links = [
  ["About", "#about"],
  ["Services", "#services"],
  ["ARIVU LLM", "#arivu"],
  ["Insights", "#insights"],
];

export default function Header() {
  return (
    <header className="fixed top-2 z-30 w-full md:top-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-white/90 px-3 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/80 backdrop-blur-xs">
          {/* Site branding */}
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          {/* Section links */}
          <nav className="hidden md:block" aria-label="Sections">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="rounded-lg px-3 py-1.5 text-gray-600 transition hover:bg-gray-100 hover:text-gray-900"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CTA */}
          <ul className="flex flex-1 items-center justify-end gap-3">
            <li>
              <Link
                href="#contact"
                className="btn-sm bg-gray-800 text-gray-200 shadow-sm hover:bg-gray-900"
              >
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
