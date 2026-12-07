import Image from "next/image";
import Link from "next/link";
import LogoImg from "@/public/brand/cubeai-logo.png";
import { contact, services } from "@/lib/site";
import { to } from "@/lib/v2";

const columns: [string, [string, string][]][] = [
  [
    "Company",
    [
      ["About", "/about"],
      ["Careers", "/careers"],
      ["Internships", "/internships"],
      ["Webinars", "/webinars"],
      ["Opportunities", "/opportunities"],
      ["Contact", "/contact"],
    ],
  ],
  ["Services", services.map((s) => [s.code, `/services/${s.id}`] as [string, string])],
  [
    "Platform",
    [
      ["Products", "/products"],
      ["ARIVU LLM", "/arivu-llm"],
      ["Foundation models", "/foundation-models"],
      ["Insights", "/insights"],
      ["AI solutions guide", "/solutions/ai-solutions"],
      ["Enterprise software guide", "/solutions/enterprise-software"],
    ],
  ],
];

export default function Footer() {
  return (
    <footer className="px-2 pb-2">
      <div className="rounded-[28px] bg-gray-100">
        <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Link href="/v2" aria-label="CubeAI Solutions home" className="inline-flex">
                <Image src={LogoImg} alt="CubeAI Solutions" height={36} />
              </Link>
              <p className="mt-5 max-w-xs text-gray-600">
                Building intelligent digital systems for business growth through AI, automation and enterprise technology.
              </p>
              <address className="mt-6 space-y-1 text-sm not-italic text-gray-600">
                <a href={`mailto:${contact.email}`} className="block text-gray-900 hover:underline">
                  {contact.email}
                </a>
                <a href={contact.phoneHref} className="block hover:text-gray-900">
                  {contact.phone}
                </a>
                <span className="block">{contact.address.join(", ")}</span>
                <span className="block">{contact.hours.join(" · ")}</span>
              </address>
              <div className="mt-6 flex gap-2">
                {contact.social.map(([name, href]) => (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full px-4 py-1.5 text-sm text-gray-700 ring-1 ring-gray-300 transition hover:bg-white"
                  >
                    {name}
                  </a>
                ))}
              </div>
            </div>
            {columns.map(([title, links]) => (
              <div key={title} className="lg:col-span-2 lg:first-of-type:col-start-6">
                <h3 className="text-sm font-medium text-gray-900">{title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={to(href)} className="text-gray-600 transition hover:text-gray-900">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-col gap-3 border-t border-gray-200 pt-6 text-xs text-gray-500 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} CubeAI Solutions Pvt. Ltd. All rights reserved.</p>
            <p className="md:text-right">
              3D robots:{" "}
              <a className="underline hover:text-gray-900" href="https://community.spline.design/file/615b9422-9985-43f6-8593-d7d7bc3b0be1" target="_blank" rel="noreferrer">
                NEXBOT
              </a>{" "}
              by aximoris and{" "}
              <a className="underline hover:text-gray-900" href="https://community.spline.design/file/8cfb6748-f3dd-44dd-89fb-f46c7ab4186e" target="_blank" rel="noreferrer">
                GENKUB
              </a>{" "}
              by kubrakgv, both{" "}
              <a className="underline hover:text-gray-900" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
                CC BY 4.0
              </a>
              , adapted for the web ·{" "}
              <a className="underline hover:text-gray-900" href="https://www.cubeaisolutions.com/privacy-policy" target="_blank" rel="noreferrer">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
