import Link from "next/link";
import Logo from "./logo";
import { contact } from "@/lib/site";

const SITE = "https://www.cubeaisolutions.com";

const columns: { title: string; links: [string, string][] }[] = [
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Products", "/products"],
      ["Foundation models", "/foundation-models"],
      ["Careers", "/careers"],
      ["Opportunities", "/opportunities"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Services",
    links: [
      ["AI & ML Solutions", "aima"],
      ["Data Analytics", "aida"],
      ["Vision AI", "vision-ai"],
      ["Cyber Tech Innovation", "cyti"],
      ["Embedded Systems & IoT", "cubebotics"],
      ["Data & Cloud Engineering", "dce"],
      ["Future Technology", "tech-solution"],
    ].map(([label, id]) => [label, `/services/${id}`] as [string, string]),
  },
  {
    title: "Resources",
    links: [
      ["Insights", "/insights"],
      ["ARIVU LLM", "/arivu-llm"],
      ["Internships", "/internships"],
      ["Webinars", "/webinars"],
      ["AI solutions guide", "/solutions/ai-solutions"],
      ["Enterprise software guide", "/solutions/enterprise-software"],
    ],
  },
];

export default function Footer({ border = false }: { border?: boolean }) {
  return (
    <footer>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top area: Blocks */}
        <div
          className={`grid gap-10 py-8 sm:grid-cols-12 md:py-12 ${border ? "border-t [border-image:linear-gradient(to_right,transparent,var(--color-slate-200),transparent)1]" : ""}`}
        >
          {/* 1st block */}
          <div className="space-y-3 sm:col-span-12 lg:col-span-4">
            <div>
              <Logo />
            </div>
            <p className="text-sm text-gray-600">
              Building intelligent digital systems for business growth through
              AI, automation and enterprise technology.
            </p>
            <address className="space-y-1 text-sm not-italic text-gray-600">
              <a className="block text-blue-600 hover:text-blue-700" href="mailto:contact@cubeaisolutions.com">
                contact@cubeaisolutions.com
              </a>
              <a className="block hover:text-gray-900" href="tel:+919486938781">+91 94869 38781</a>
              <span className="block">{contact.address.join(", ")}</span>
            </address>
          </div>

          {columns.map((c) => (
            <div key={c.title} className="space-y-2 sm:col-span-6 md:col-span-4 lg:col-span-2">
              <h3 className="text-sm font-medium">{c.title}</h3>
              <ul className="space-y-2 text-sm">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    {href.startsWith("http") ? (
                      <a className="text-gray-600 transition hover:text-gray-900" href={href} target="_blank" rel="noreferrer">
                        {label}
                      </a>
                    ) : (
                      <Link className="text-gray-600 transition hover:text-gray-900" href={href}>
                        {label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="text-sm text-gray-600 sm:col-span-12 lg:col-span-2">
            <h3 className="mb-2 font-medium text-gray-900">Business hours</h3>
            {contact.hours.map((h) => (
              <p key={h}>{h}</p>
            ))}
            <h3 className="mb-2 mt-5 font-medium text-gray-900">Follow</h3>
            {contact.social.map(([label, href]) => (
              <a key={label} className="block hover:text-gray-900" href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 pb-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 CubeAI Solutions Pvt. Ltd. All rights reserved.</p>
          <p className="text-gray-400">Secure systems · Scalable architecture · Long-term technology partnership</p>
          <a className="hover:text-gray-900" href={`${SITE}/privacy-policy`} target="_blank" rel="noreferrer">
            Privacy Policy
          </a>
        </div>
      </div>

      {/* Big text */}
      <div className="relative -mt-16 h-60 w-full" aria-hidden="true">
        <div className="pointer-events-none absolute left-1/2 -z-10 -translate-x-1/2 text-center text-[300px] font-bold leading-none before:bg-linear-to-b before:from-gray-200 before:to-gray-100/30 before:to-80% before:bg-clip-text before:text-transparent before:content-['CubeAI'] after:absolute after:inset-0 after:bg-gray-300/70 after:bg-clip-text after:text-transparent after:mix-blend-darken after:content-['CubeAI'] after:[text-shadow:0_1px_0_white]"></div>
        {/* Glow */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2/3"
          aria-hidden="true"
        >
          <div className="h-56 w-56 rounded-full border-[20px] border-blue-700 blur-[80px]"></div>
        </div>
      </div>
    </footer>
  );
}
