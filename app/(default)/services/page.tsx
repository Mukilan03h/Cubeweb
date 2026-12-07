import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import ProcessSteps from "@/components/process-steps";
import Cta from "@/components/cta";
import { services } from "@/lib/site";

export const metadata = {
  title: "Services — CubeAI Solutions",
  description:
    "AI-powered business solutions: AIMA, AIDA, VisionAI, CyTI, Cubebotics, DCE and Future Technology & Services.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="AI-powered"
        accent="business solutions"
        text="Comprehensive AI-powered services designed to transform your business and drive innovation across all industries — machine learning, data analytics, cybersecurity, IoT, and cloud engineering, tailored to your business."
        image="/img/hero-hand.webp"
      >
        <nav aria-label="Services on this page" className="flex flex-wrap justify-center gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-gray-200 backdrop-blur-sm transition hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white"
            >
              {s.code}
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="space-y-20 py-16 md:space-y-32 md:py-28">
            {services.map((s, i) => {
              const flip = i % 2 === 1;
              return (
                <article key={s.id} id={s.id} className="grid scroll-mt-28 items-center gap-10 md:grid-cols-2 md:gap-16">
                  {/* Image with parallax inside a fixed frame */}
                  <div className={`relative ${flip ? "md:order-2" : ""}`} data-aos="zoom-y-out">
                    <div
                      className="absolute -inset-4 -z-10 rounded-[2rem] bg-linear-to-tr from-blue-600/40 to-sky-400/30 opacity-60 blur-2xl"
                      aria-hidden="true"
                    />
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-gray-900 shadow-xl ring-1 ring-black/5">
                      <Parallax speed={0.12} className="absolute -inset-y-[12%] inset-x-0">
                        <Image src={s.image} alt={`${s.code} — ${s.name}`} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                      </Parallax>
                      <div className="absolute inset-0 bg-linear-to-t from-gray-900/70 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-semibold text-blue-700 backdrop-blur-sm">
                        {s.code}
                      </span>
                    </div>
                  </div>

                  <div data-aos="zoom-y-out" data-aos-delay={100}>
                    <p className="text-sm font-semibold tracking-wide text-blue-600">
                      0{i + 1} · {s.code}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold">{s.name}</h2>
                    <p className="mt-4 text-gray-700">{s.long}</p>
                    <h3 className="mt-6 text-sm font-semibold text-gray-900">Key features</h3>
                    <ul className="mt-3 grid gap-x-6 gap-y-2 text-[15px] text-gray-700 sm:grid-cols-2">
                      {s.features.map((f) => (
                        <li key={f} className="flex gap-2">
                          <svg className="mt-1 shrink-0 fill-blue-500" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                            <path d="M14.29 2.614a1 1 0 0 0-1.58-1.228L6.407 9.492l-3.199-3.2a1 1 0 1 0-1.414 1.415l4 4a1 1 0 0 0 1.496-.093l7-9Z" />
                          </svg>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link
                        href={`/services/${s.id}`}
                        className="btn-sm bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700"
                      >
                        Explore {s.code} <span className="ml-1 text-blue-200">-&gt;</span>
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(s.code)}`}
                        className="btn-sm bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50"
                      >
                        Discuss {s.code}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ProcessSteps />
      <Cta title="Have questions about our services?" button="Contact us" />
    </>
  );
}
