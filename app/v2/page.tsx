import Link from "next/link";
import HomeHero from "@/components/v2/home-hero";
import ProductsTabs from "@/components/v2/products-tabs";
import ArticleCard from "@/components/v2/article-card";
import Cta from "@/components/v2/cta";
import { Stage, Arrow, Button, Check, Glass, SectionHead } from "@/components/v2/ui";
import { industries, process, services, technologies } from "@/lib/site";
import { articles } from "@/lib/articles";

export const metadata = { title: { absolute: "CubeAI Solutions — AI that transforms businesses" } };

const projectStats = [
  ["70+", "Projects delivered"],
  ["40+", "Happy clients"],
  ["50+", "Collaborations"],
  ["150+", "AI product solutions"],
];

const reasons = [
  ["Industry-focused AI expertise", "Deep domain knowledge across multiple industries with proven AI implementation experience."],
  ["Scalable & secure architectures", "Enterprise-grade AI solutions built with security and scalability at the core."],
  ["Customized solutions", "Tailored AI solutions designed specifically for your unique business challenges."],
  ["Expert team", "Experienced AI engineers, data scientists, and consultants with proven track records."],
  ["Innovation & quality", "Committed to delivering cutting-edge AI solutions with uncompromising quality standards."],
];

const featured = [
  { s: services[0] },
  { s: services[1] },
  { s: services[2] },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* What we do */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="What we do"
            lead="Seven ways CubeAI"
            muted="moves your business forward."
            action={
              <Button href="/services" variant="ghost" className="group shrink-0">
                All services <Arrow />
              </Button>
            }
          />
          <div className="grid gap-8 md:grid-cols-3">
            {featured.map(({ s }, i) => (
              <Link key={s.id} href={`/v2/services/${s.id}`} className="group block" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                <Stage className="aspect-[5/4]">
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    <Glass className="w-full max-w-[260px] transition duration-500 group-hover:-translate-y-1">
                      <p className="text-[11px] tracking-wide text-gray-500">{s.code}</p>
                      <ul className="mt-2 space-y-1.5">
                        {s.features.slice(0, 3).map((f) => (
                          <li key={f} className="flex gap-2 text-[13px] leading-snug text-gray-800">
                            <Check className="text-emerald-600" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </Glass>
                  </div>
                </Stage>
                <h3 className="mt-6 text-lg text-gray-900">{s.name}</h3>
                <p className="mt-2 line-clamp-3 text-gray-600">{s.short}</p>
              </Link>
            ))}
          </div>
          <ul className="mt-14 divide-y divide-gray-200 border-y border-gray-200" data-reveal>
            {services.slice(3).map((s) => (
              <li key={s.id}>
                <Link href={`/v2/services/${s.id}`} className="group grid items-center gap-2 py-5 md:grid-cols-12 md:gap-6">
                  <span className="text-sm text-gray-500 md:col-span-2">{s.code}</span>
                  <span className="font-serif text-2xl text-gray-900 md:col-span-4">{s.name}</span>
                  <span className="text-gray-600 md:col-span-5 md:line-clamp-2">{s.short}</span>
                  <span className="text-right text-gray-400 transition group-hover:translate-x-1 group-hover:text-gray-900 md:col-span-1" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission quote */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8" data-reveal>
          <p className="font-serif text-3xl leading-snug text-gray-900 md:text-[2.75rem] md:leading-[1.2]">
            “We help businesses unlock the power of data through{" "}
            <span className="text-gray-500">intelligent automation, predictive analytics</span> and custom AI solutions
            tailored to real-world challenges.”
          </p>
          <p className="mt-6 text-sm text-gray-500">CubeAI Solutions · KSR Kalvi Nagar, Tiruchengode</p>
        </div>
      </section>

      {/* Feature rows */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-8">
          <SectionHead eyebrow="Why it works" lead="Real projects." muted="Measurable results." />

          {/* Industries */}
          <div id="industries" className="grid scroll-mt-28 items-center gap-8 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-2" data-reveal>
            <Stage className="min-h-[420px] rounded-[26px]">
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <Glass className="float-slow w-full max-w-sm">
                  <p className="text-xs text-gray-500">Engagements</p>
                  <dl className="mt-3 grid grid-cols-2 gap-3">
                    {projectStats.map(([n, l]) => (
                      <div key={l} className="rounded-xl bg-gray-100 p-3">
                        <dd className="font-serif text-3xl text-gray-900">{n}</dd>
                        <dt className="mt-0.5 text-xs text-gray-500">{l}</dt>
                      </div>
                    ))}
                  </dl>
                </Glass>
              </div>
            </Stage>
            <div className="p-6 md:p-10">
              <h3 className="font-serif text-4xl leading-tight text-gray-900">AI real-world applications across industries</h3>
              <p className="mt-4 text-gray-600">
                70+ successful AI engagements across manufacturing, finance, healthcare, and logistics. Our teams combine AI,
                IoT, cloud, and automation to deliver measurable ROI for every partner.
              </p>
              <ul className="mt-6 grid gap-x-6 gap-y-1 sm:grid-cols-2">
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <Link href={`/v2/industries/${ind.slug}`} className="group flex items-center justify-between border-b border-gray-200 py-2.5 text-gray-800 hover:text-gray-900">
                      {ind.name}
                      <span className="text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-gray-900" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ARIVU */}
          <div className="grid items-center gap-8 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-2" data-reveal>
            <div className="order-2 p-6 md:p-10 lg:order-1">
              <p className="text-sm text-gray-500">Tamil language foundation model</p>
              <h3 className="mt-2 font-serif text-4xl leading-tight text-gray-900">ARIVU LLM — intelligence that understands Tamil</h3>
              <p className="mt-4 text-gray-600">
                Advancing Tamil-first artificial intelligence through language understanding, knowledge and voice — making AI
                more accessible, useful and natural for Tamil speakers.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["Language understanding", "Text generation", "Voice experiences", "Knowledge RAG", "Domain adaptation"].map((c) => (
                  <li key={c} className="rounded-full bg-white px-3 py-1 text-sm text-gray-700 ring-1 ring-gray-200">
                    {c}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/arivu-llm" className="group">
                  Discover ARIVU LLM <Arrow />
                </Button>
                <Button href="/contact?topic=ARIVU%20LLM%20partnership" variant="ghost">
                  Partner with us
                </Button>
              </div>
            </div>
            <Stage className="order-1 min-h-[420px] rounded-[26px] lg:order-2">
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <Glass className="float-slow w-full max-w-sm">
                  <p className="text-xs text-gray-500">Spoken, colloquial Tamil</p>
                  <p className="mt-3 rounded-xl rounded-tr-sm bg-gray-900 px-3 py-2 font-tamil text-sm leading-relaxed text-white">
                    “கொஞ்சம் எளிமையா, அன்றாட பேச்சு வழக்கில் புரிய வைக்க முடியுமா?”
                  </p>
                  <p className="mt-2 text-xs text-gray-500">“Can you explain it simply, the way we speak every day?”</p>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-gray-100 px-3 py-2">
                    <span className="font-tamil text-2xl text-gray-900">அ</span>
                    <span className="text-xs text-gray-600">Morphology, sandhi and dialects handled natively</span>
                  </div>
                </Glass>
              </div>
            </Stage>
          </div>

          {/* Process */}
          <div className="grid items-center gap-8 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-2" data-reveal>
            <Stage className="min-h-[420px] rounded-[26px]">
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <Glass className="float-slow w-full max-w-sm">
                  <p className="text-xs text-gray-500">Engagement timeline</p>
                  <ol className="mt-3 space-y-2">
                    {process.map((p, i) => (
                      <li key={p.title} className="flex items-center gap-3 rounded-xl bg-gray-100 px-3 py-2">
                        <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${i === 3 ? "bg-gray-900 text-white" : "bg-white text-gray-700 ring-1 ring-gray-200"}`}>
                          {i + 1}
                        </span>
                        <span className="text-sm text-gray-800">{p.title}</span>
                        {i < 3 && <Check className="ml-auto text-emerald-600" />}
                      </li>
                    ))}
                  </ol>
                </Glass>
              </div>
            </Stage>
            <div className="p-6 md:p-10">
              <h3 className="font-serif text-4xl leading-tight text-gray-900">A process that starts with your business, not the model</h3>
              <ol className="mt-6 space-y-4">
                {process.map((p, i) => (
                  <li key={p.title} className="grid grid-cols-[2rem_1fr] gap-2">
                    <span className="font-serif text-xl text-gray-400">0{i + 1}</span>
                    <div>
                      <p className="text-gray-900">{p.title}</p>
                      <p className="text-sm text-gray-600">{p.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Products"
            lead="One platform."
            muted="Every team it touches."
            action={
              <Button href="/products" variant="ghost" className="group shrink-0">
                All products <Arrow />
              </Button>
            }
          />
          <ProductsTabs />
        </div>
      </section>

      {/* Why CubeAI */}
      <section className="bg-gray-100 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            center
            eyebrow="Why CubeAI"
            lead="Partner with leaders"
            muted="in AI transformation."
          />
          <dl className="mx-auto mb-12 grid max-w-4xl grid-cols-2 gap-6 text-center md:grid-cols-4" data-reveal>
            {[
              ["500+", "AI models deployed"],
              ["98%", "Client satisfaction"],
              ["50+", "Enterprise clients"],
              ["15+", "Industries served"],
            ].map(([n, l]) => (
              <div key={l}>
                <dd className="font-serif text-5xl text-gray-900">{n}</dd>
                <dt className="mt-1 text-sm text-gray-500">{l}</dt>
              </div>
            ))}
          </dl>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {reasons.map(([t, d], i) => (
              <div key={t} className="rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200" data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <p className="text-gray-900">{t}</p>
                <p className="mt-2 text-sm text-gray-600">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center" data-reveal>
            <p className="text-sm text-gray-500">Technologies we work with</p>
            <ul className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-2">
              {technologies.map((t) => (
                <li key={t} className="rounded-full bg-gray-50 px-3 py-1 text-sm text-gray-700 ring-1 ring-gray-200">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Insights"
            lead="From our blog."
            muted="Ideas worth reading."
            action={
              <Button href="/insights" variant="ghost" className="group shrink-0">
                All articles <Arrow />
              </Button>
            }
          />
          <div className="grid gap-10 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <ArticleCard key={a.slug} a={a} delay={i * 100} />
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
