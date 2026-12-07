import Link from "next/link";
import { marked } from "marked";
import PageHero from "@/components/page-hero";
import Cta from "@/components/cta";
import type { DocEntry } from "@/lib/pages";

export type AsideLink = { label: string; href: string; active?: boolean };

/** Detail page for a service, product, industry or solution guide. */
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
  // Body is our own copy from content/pages.json, not user input.
  const html = await marked.parse(entry.body);
  const [title, ...rest] = entry.title.split(" – ");

  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        accent={rest.length ? rest.join(" – ") : undefined}
        text={entry.subtitle}
        image={entry.hero ?? fallbackImage}
      >
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href={`/contact?topic=${encodeURIComponent(contactTopic)}`}
            className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700"
          >
            Get started <span className="ml-1 text-blue-200">-&gt;</span>
          </Link>
          <Link href={back.href} className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
            {back.label}
          </Link>
        </div>
      </PageHero>

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-12 py-12 md:py-20 lg:grid-cols-12">
            <div
              className="prose prose-lg prose-gray max-w-none prose-headings:tracking-tight prose-h2:mt-12 prose-h2:text-3xl prose-h3:text-xl prose-h4:text-base prose-h4:text-blue-700 prose-a:text-blue-600 prose-strong:text-gray-900 prose-img:rounded-2xl prose-img:shadow-lg prose-li:my-1 prose-li:marker:text-blue-500 lg:col-span-8 [&>*:first-child]:mt-0"
              dangerouslySetInnerHTML={{ __html: html }}
            />

            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="relative overflow-hidden rounded-2xl bg-gray-900 p-6 text-gray-300 shadow-xl">
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-600 opacity-40 blur-[70px]" aria-hidden="true" />
                  <p className="relative text-lg font-bold text-white">Talk to our team</p>
                  <p className="relative mt-2 text-sm">
                    Tell us about your goals and we’ll show you how {title} fits your business.
                  </p>
                  <Link
                    href={`/contact?topic=${encodeURIComponent(contactTopic)}`}
                    className="btn-sm relative mt-5 w-full bg-linear-to-t from-blue-600 to-blue-500 text-white hover:from-blue-700"
                  >
                    Contact us
                  </Link>
                </div>
                <nav aria-label={asideTitle} className="rounded-2xl bg-white p-5 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60">
                  <p className="mb-3 text-sm font-semibold text-gray-900">{asideTitle}</p>
                  <ul className="space-y-1 text-sm">
                    {aside.map((l) => (
                      <li key={l.href}>
                        <Link
                          href={l.href}
                          aria-current={l.active ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 transition ${
                            l.active ? "bg-blue-50 font-medium text-blue-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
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
        </div>
      </section>

      <Cta />
    </>
  );
}
