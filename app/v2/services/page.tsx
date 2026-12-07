import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { Arrow, Button, Check, Glass, SectionHead } from "@/components/v2/ui";
import { process, services } from "@/lib/site";

export const metadata = {
  title: "Services",
  description: "AI-powered business solutions: AIMA, AIDA, VisionAI, CyTI, Cubebotics, DCE and Future Technology & Services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        lead="AI-powered"
        muted="business solutions."
        text="Comprehensive AI-powered services designed to transform your business and drive innovation across all industries — machine learning, data analytics, cybersecurity, IoT, and cloud engineering, tailored to your business."
        card={
          <Glass className="float-slow w-full max-w-sm">
            <p className="text-xs text-gray-500">Seven practices</p>
            <ul className="mt-3 space-y-1.5">
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="flex items-center justify-between rounded-xl bg-gray-100 px-3 py-2 text-sm text-gray-800 transition hover:bg-gray-200">
                    <span>{s.code}</span>
                    <span className="truncate pl-3 text-xs text-gray-500">{s.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Glass>
        }
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          {services.map((s, i) => (
            <article
              key={s.id}
              id={s.id}
              className="grid scroll-mt-28 items-stretch gap-6 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-2"
              data-reveal
            >
              <div className={`relative min-h-[320px] overflow-hidden rounded-[26px] bg-gray-200 ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.image} alt={`${s.code} — ${s.name}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-sm text-gray-900 backdrop-blur">
                  0{i + 1} · {s.code}
                </span>
              </div>
              <div className="p-6 md:p-10">
                <h2 className="text-4xl leading-tight text-gray-900">{s.name}</h2>
                <p className="mt-4 text-gray-600">{s.long}</p>
                <p className="mt-6 text-sm text-gray-500">Key features</p>
                <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex gap-2 text-[15px] text-gray-800">
                      <Check className="text-emerald-600" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`/services/${s.id}`} className="group">
                    Explore {s.code} <Arrow />
                  </Button>
                  <Button href={`/contact?service=${encodeURIComponent(s.code)}`} variant="ghost">
                    Discuss {s.code}
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="How we work" lead="From discovery" muted="to measurable impact." />
          <ol className="grid gap-4 md:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="rounded-3xl bg-gray-100 p-7" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
                <span className="font-serif text-3xl text-gray-400">0{i + 1}</span>
                <p className="mt-6 text-lg text-gray-900">{p.title}</p>
                <p className="mt-2 text-sm text-gray-600">{p.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-gray-600" data-reveal>
            Looking for a specific guide?{" "}
            <Link href="/v2/solutions/ai-solutions" className="text-gray-900 underline underline-offset-4">
              Enterprise AI solutions
            </Link>{" "}
            ·{" "}
            <Link href="/v2/solutions/enterprise-software" className="text-gray-900 underline underline-offset-4">
              Enterprise software
            </Link>
          </p>
        </div>
      </section>

      <Cta lead="Have questions" muted="about our services?" button="Contact us" />
    </>
  );
}
