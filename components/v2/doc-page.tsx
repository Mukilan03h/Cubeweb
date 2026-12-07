import Link from "next/link";
import { marked } from "marked";
import PageHero from "./page-hero";
import Cta from "./cta";
import { Arrow, Button } from "./ui";
import type { DocEntry } from "@/lib/pages";
import { rewriteLinks, to } from "@/lib/v2";

export type AsideLink = { label: string; href: string; active?: boolean };

/** Detail page for a service, product, industry or solution guide (new UI). */
export default async function DocPage({
  entry,
  eyebrow,
  fallbackImage,
  back,
  asideTitle,
  aside,
  contactTopic,
}: {
  entry: DocEntry;
  eyebrow: string;
  fallbackImage: string;
  back: AsideLink;
  asideTitle: string;
  aside: AsideLink[];
  contactTopic: string;
}) {
  // Body is our own copy from content/pages.json, not user input. Links are pointed at /v2.
  const html = rewriteLinks(await marked.parse(entry.body));
  const [title, ...rest] = entry.title.split(" – ");
  const contactHref = `/contact?topic=${encodeURIComponent(contactTopic)}`;

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        lead={title}
        muted={rest.length ? rest.join(" – ") : undefined}
        text={entry.subtitle}
        image={entry.hero ?? fallbackImage}
        imageAlt={title}
        actions={
          <>
            <Button href={contactHref} className="group">
              Get started <Arrow />
            </Button>
            <Button href={back.href} variant="ghost">
              {back.label}
            </Button>
          </>
        }
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <article
            className="prose prose-lg max-w-none text-gray-700 prose-headings:font-serif prose-headings:font-normal prose-headings:tracking-tight prose-headings:text-gray-900 prose-h2:mt-14 prose-h2:text-4xl prose-h3:text-2xl prose-h4:font-inter prose-h4:text-base prose-h4:font-medium prose-a:text-gray-900 prose-a:underline-offset-4 prose-strong:font-medium prose-strong:text-gray-900 prose-img:rounded-3xl prose-li:my-1 prose-li:marker:text-gray-400 lg:col-span-8 [&>*:first-child]:mt-0"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <aside className="lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-28">
              <div className="rounded-3xl bg-gray-900 p-7 text-gray-300">
                <p className="font-serif text-2xl text-white">Talk to our team</p>
                <p className="mt-2 text-sm">Tell us about your goals and we’ll show you how {title} fits your business.</p>
                <Link
                  href={to(contactHref)}
                  className="mt-5 inline-flex w-full justify-center rounded-full bg-white px-5 py-2.5 text-[15px] text-gray-900 transition hover:bg-gray-100"
                >
                  Contact us
                </Link>
              </div>
              <nav aria-label={asideTitle} className="rounded-3xl bg-gray-100 p-3">
                <p className="px-3 pb-2 pt-2 text-sm text-gray-500">{asideTitle}</p>
                <ul className="space-y-0.5 text-[15px]">
                  {aside.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={to(l.href)}
                        aria-current={l.active ? "page" : undefined}
                        className={`block rounded-2xl px-3 py-2 transition ${
                          l.active ? "bg-white text-gray-900 shadow-sm ring-1 ring-gray-200" : "text-gray-600 hover:bg-white/60 hover:text-gray-900"
                        }`}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </section>

      <Cta />
    </>
  );
}
