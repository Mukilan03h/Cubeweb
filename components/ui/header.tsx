"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./logo";
import { mobileNav, nav } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed top-2 z-30 w-full md:top-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative flex h-14 items-center justify-between gap-3 rounded-2xl bg-white/95 px-3 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/80 backdrop-blur-xs">
          <div className="flex flex-1 items-center">
            <Logo />
          </div>

          <nav className="hidden xl:block" aria-label="Main">
            <ul className="flex items-center gap-1 text-sm font-medium">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`rounded-lg px-3 py-1.5 transition ${
                      isActive(href)
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-1 items-center justify-end gap-2">
            <Link
              href="/contact"
              className="btn-sm bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700 hover:to-blue-600"
            >
              Get Started
            </Link>
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {open ? (
                  <path d="M4 4l10 10M14 4L4 14" />
                ) : (
                  <path d="M2 5h14M2 9h14M2 13h14" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <nav
            id="mobile-nav"
            aria-label="Main"
            className="mt-2 rounded-2xl bg-white/95 p-2 shadow-lg ring-1 ring-gray-200/80 backdrop-blur-xs xl:hidden"
          >
            <ul className="grid gap-1 text-base font-medium sm:grid-cols-2">
              {mobileNav.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive(href) ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2.5 ${
                      isActive(href) ? "bg-blue-50 text-blue-600" : "text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
