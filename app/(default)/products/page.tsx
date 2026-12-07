import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import Cta from "@/components/cta";
import { products } from "@/lib/site";

export const metadata = {
  title: "Products — CubeAI Solutions",
  description:
    "AI-powered enterprise products: iSpeak AI Voice Agent, Andromeda CRM, Orion ERP, Nebula CDM, Cosmos Orchestration, HireFlow, GMS, ESAA and ARIVU LLM.",
};

export default function ProductsPage() {
  const [first, ...rest] = products;
  return (
    <>
      <PageHero
        eyebrow="Our products"
        title="AI-powered"
        accent="enterprise products"
        text="Discover our suite of AI-powered enterprise solutions designed to streamline operations, enhance customer relationships, and accelerate digital transformation."
        image="/img/pages/cubeai-enterprise-products-ai-business-solutions.webp"
      />

      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-12 md:py-20">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">AI business transformation tools</p>
              <h2 className="text-3xl font-bold md:text-4xl">Run every part of your business smarter</h2>
              <p className="mt-4 text-lg text-gray-700">
                From managing customer relationships and data to organizing workflows and business
                operations — AI-based products designed to help your business run smoothly.
              </p>
            </div>

            {/* Featured product */}
            <Link
              href={first.href}
              className="group relative mb-8 grid overflow-hidden rounded-3xl bg-gray-900 shadow-xl md:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
                <Parallax speed={0.1} className="absolute -inset-y-[12%] inset-x-0">
                  <Image src={first.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                </Parallax>
              </div>
              <div className="relative flex flex-col justify-center p-8 md:p-12">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-blue-600 opacity-40 blur-[100px]" aria-hidden="true" />
                <p className="relative text-sm font-semibold text-blue-300">{first.tagline}</p>
                <h3 className="relative mt-2 text-3xl font-bold text-white">{first.name}</h3>
                <p className="relative mt-4 text-gray-300">{first.description}</p>
                <span className="relative mt-6 inline-flex items-center font-medium text-blue-300">
                  Learn more <span className="ml-1 transition-transform group-hover:translate-x-1">-&gt;</span>
                </span>
              </div>
            </Link>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {rest.map((p, i) => (
                <Link
                  key={p.name}
                  href={p.href}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
                  data-aos="zoom-y-out"
                  data-aos-delay={(i % 4) * 80}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex grow flex-col p-5">
                    <h3 className="font-bold text-gray-900">{p.name}</h3>
                    <p className="mt-1 text-sm font-medium text-blue-600">{p.tagline}</p>
                    <p className="mt-2 text-sm text-gray-600">{p.description}</p>
                    <span className="mt-auto pt-4 text-sm font-medium text-blue-600">
                      Learn more <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta title="Find the right product for your team" button="Book a demo" />
    </>
  );
}
