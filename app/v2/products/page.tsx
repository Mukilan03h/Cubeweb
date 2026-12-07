import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { Arrow, SectionHead } from "@/components/v2/ui";
import { products } from "@/lib/site";
import { to } from "@/lib/v2";

export const metadata = {
  title: "Products",
  description:
    "AI-powered enterprise products: iSpeak AI Voice Agent, Andromeda CRM, Orion ERP, Nebula CDM, Cosmos Orchestration, HireFlow, GMS, ESAA and ARIVU LLM.",
};

export default function ProductsPage() {
  const [first, ...rest] = products;
  return (
    <>
      <PageHero
        eyebrow="Our products"
        lead="AI-powered"
        muted="enterprise products."
        text="Discover our suite of AI-powered enterprise solutions designed to streamline operations, enhance customer relationships, and accelerate digital transformation."
        image="/img/pages/cubeai-enterprise-products-ai-business-solutions.webp"
        imageAlt="CubeAI enterprise products"
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="AI business transformation tools"
            lead="Run every part of your business"
            muted="smarter."
            text="From managing customer relationships and data to organizing workflows and business operations — AI-based products designed to help your business run smoothly."
          />

          <Link href={to(first.href)} className="group grid items-stretch gap-6 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-2" data-reveal>
            <div className="relative min-h-[320px] overflow-hidden rounded-[26px] bg-gray-200">
              <Image src={first.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.02]" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-sm text-gray-500">Featured</p>
              <h2 className="mt-2 text-4xl text-gray-900">{first.name}</h2>
              <p className="mt-2 text-lg text-gray-600">{first.tagline}</p>
              <p className="mt-4 text-gray-600">{first.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-gray-900">
                Explore {first.name.replace("™", "")} <Arrow />
              </span>
            </div>
          </Link>

          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rest.map((p, i) => (
              <Link key={p.name} href={to(p.href)} className="group block rounded-[28px] bg-gray-100 p-2" data-reveal style={{ ["--d" as string]: `${(i % 4) * 80}ms` }}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-gray-200">
                  <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
                </div>
                <div className="p-4">
                  <p className="font-serif text-2xl text-gray-900">{p.name}</p>
                  <p className="mt-1 text-sm text-gray-600">{p.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Cta lead="Find the right product" muted="for your team." button="Book a demo" />
    </>
  );
}
