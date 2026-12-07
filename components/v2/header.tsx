"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import LogoImg from "@/public/brand/cubeai-logo.png";
import { products, services } from "@/lib/site";
import { to } from "@/lib/v2";

type Item = { label: string; href: string; note?: string };
type Group = { label: string; href: string; items?: Item[]; wide?: boolean };

const groups: Group[] = [
  {
    label: "Company",
    href: "/about",
    items: [
      { label: "About us", href: "/about", note: "Mission, team and culture" },
      { label: "Careers", href: "/careers", note: "Open roles at CubeAI" },
      { label: "Internships", href: "/internships", note: "Hands-on programs with mentors" },
      { label: "Webinars", href: "/webinars", note: "Live and recorded sessions" },
      { label: "Opportunities", href: "/opportunities", note: "Everything in one place" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    wide: true,
    items: services.map((s) => ({ label: s.code, href: `/services/${s.id}`, note: s.name })),
  },
  {
    label: "Products",
    href: "/products",
    wide: true,
    items: products.map((p) => ({ label: p.name, href: p.href, note: p.tagline })),
  },
  { label: "ARIVU LLM", href: "/arivu-llm" },
  { label: "Foundation models", href: "/foundation-models" },
  { label: "Insights", href: "/insights" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (!mobile) return;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [mobile]);

  const active = (href: string) => {
    const h = to(href);
    return h === "/v2" ? pathname === "/v2" : pathname === h || pathname.startsWith(h + "/");
  };
  const groupActive = (g: Group) => active(g.href) || !!g.items?.some((i) => active(i.href));

  const enter = (label: string) => {
    clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        mobile ? "bg-gray-50" : scrolled || open ? "bg-gray-50/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div
        className={`border-b transition-colors duration-300 ${scrolled || open || mobile ? "border-gray-200" : "border-transparent"}`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center gap-6 px-5 sm:px-8">
          <Link href="/v2" className="flex shrink-0 items-center" aria-label="CubeAI Solutions home">
            <Image src={LogoImg} alt="CubeAI Solutions" height={34} priority />
          </Link>

          <nav className="hidden flex-1 justify-center xl:flex" aria-label="Main">
            <ul className="flex items-center gap-1">
              {groups.map((g) => (
                <li
                  key={g.label}
                  className="relative"
                  onMouseEnter={() => g.items && enter(g.label)}
                  onMouseLeave={() => g.items && leave()}
                >
                  {g.items ? (
                    <button
                      type="button"
                      aria-expanded={open === g.label}
                      aria-haspopup="true"
                      onClick={() => setOpen(open === g.label ? null : g.label)}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[15px] transition ${
                        groupActive(g) ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {g.label}
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        className={`transition-transform duration-200 ${open === g.label ? "rotate-180" : ""}`}
                        aria-hidden="true"
                      >
                        <path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                      </svg>
                    </button>
                  ) : (
                    <Link
                      href={to(g.href)}
                      aria-current={active(g.href) ? "page" : undefined}
                      className={`inline-flex rounded-full px-3.5 py-2 text-[15px] transition ${
                        active(g.href) ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      {g.label}
                    </Link>
                  )}
                  {groupActive(g) && (
                    <span className="absolute inset-x-3.5 -bottom-[17px] h-px bg-gray-900" aria-hidden="true" />
                  )}

                  {g.items && (
                    <div
                      className={`absolute left-1/2 top-full pt-4 transition duration-200 ${
                        open === g.label
                          ? "visible -translate-x-1/2 opacity-100"
                          : "invisible -translate-x-1/2 translate-y-1 opacity-0"
                      }`}
                    >
                      <div
                        className={`rounded-2xl bg-white p-2 shadow-xl shadow-gray-900/[0.06] ring-1 ring-gray-200 ${
                          g.wide ? "grid w-[640px] grid-cols-2 gap-0.5" : "w-72"
                        }`}
                      >
                        {g.items.map((i) => (
                          <Link
                            key={i.href}
                            href={to(i.href)}
                            className={`block rounded-xl px-3.5 py-2.5 transition hover:bg-gray-100 ${active(i.href) ? "bg-gray-100" : ""}`}
                          >
                            <span className="block text-sm font-medium text-gray-900">{i.label}</span>
                            {i.note && <span className="mt-0.5 block text-[13px] leading-snug text-gray-500">{i.note}</span>}
                          </Link>
                        ))}
                        <Link
                          href={to(g.href)}
                          className={`flex items-center justify-between rounded-xl bg-gray-100 px-3.5 py-2.5 text-sm text-gray-700 hover:text-gray-900 ${g.wide ? "col-span-2 mt-1" : "mt-1"}`}
                        >
                          View all {g.label.toLowerCase()} <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <Link href="/v2/contact" className="hidden rounded-full px-4 py-2 text-[15px] text-gray-600 hover:text-gray-900 sm:inline-flex">
              Contact
            </Link>
            <Link
              href="/v2/contact"
              className="inline-flex items-center rounded-full bg-gray-900 px-5 py-2.5 text-[15px] text-white transition hover:bg-gray-800"
            >
              Get started
            </Link>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-800 ring-1 ring-gray-300 xl:hidden"
              aria-expanded={mobile}
              aria-controls="ui2-mobile-nav"
              aria-label={mobile ? "Close menu" : "Open menu"}
              onClick={() => setMobile((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                {mobile ? <path d="M4 4l10 10M14 4L4 14" /> : <path d="M2 6h14M2 12h14" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobile && (
        <nav
          id="ui2-mobile-nav"
          aria-label="Main"
          className="h-[calc(100dvh-72px)] overflow-y-auto bg-gray-50 px-5 pb-10 pt-4 sm:px-8 xl:hidden"
        >
          <ul className="divide-y divide-gray-200">
            <li>
              <Link href="/v2" className="block py-4 font-serif text-2xl text-gray-900">
                Home
              </Link>
            </li>
            {groups.map((g) => (
              <li key={g.label}>
                {g.items ? (
                  <details className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-2xl text-gray-900">
                      {g.label}
                      <span className="text-lg text-gray-500 transition group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <ul className="mt-3 grid gap-1 sm:grid-cols-2">
                      {g.items.map((i) => (
                        <li key={i.href}>
                          <Link href={to(i.href)} className="block rounded-xl px-3 py-2 text-gray-700 hover:bg-gray-100">
                            {i.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={to(g.href)} className="block py-4 font-serif text-2xl text-gray-900">
                    {g.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href="/v2/contact" className="block py-4 font-serif text-2xl text-gray-900">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
