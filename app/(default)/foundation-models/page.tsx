import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import Cta from "@/components/cta";

export const metadata = {
  title: "Sovereign & Indic Foundation Models — CubeAI Solutions",
  description:
    "Linguistic-first, culturally authentic foundation models from CubeAI Research & Labs, led by ARIVU LLM for Tamil.",
};

const capabilities = [
  "Tamil language understanding",
  "Tamil text generation",
  "Tamil voice experiences",
  "Knowledge-grounded responses",
  "Domain adaptation",
  "Cultural dialect nuance",
];

const highlights = [
  "Understands & generates Tamil with rich morphological depth",
  "Built for natural Tamil conversations & intelligent applications",
  "Integrates with speech recognition and speech synthesis",
  "Grounded with verified Tamil documents & cultural context",
  "Specialized vocabulary adaptation for enterprise domains",
];

export default function FoundationModelsPage() {
  return (
    <>
      <PageHero
        eyebrow="CubeAI Research & Labs"
        title="Sovereign & Indic"
        accent="foundation models"
        text="Pioneering linguistic-first, culturally authentic foundation models — designed from the ground up to bring advanced generative AI, knowledge grounding, and voice to Indic languages."
        image="/img/ins-llm.webp"
      />

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Flagship Indic language model</p>
            <h2 className="text-3xl font-bold md:text-4xl">Research engineered for depth and nuance</h2>
            <p className="mt-4 text-lg text-gray-700">
              Our core foundation model research is engineered for rich morphological depth,
              dialectal nuance, and enterprise deployment.
            </p>
          </div>

          <article className="relative grid overflow-hidden rounded-3xl bg-gray-900 shadow-2xl md:grid-cols-12">
            <div className="relative flex items-center justify-center overflow-hidden p-10 md:col-span-5">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,var(--color-blue-600),transparent_65%)] opacity-60" aria-hidden="true" />
              <Parallax speed={-0.08}>
                <span className="relative block font-tamil text-[10rem] font-bold leading-none text-white drop-shadow-[0_0_40px_rgba(59,130,246,.8)]">அ</span>
              </Parallax>
              <span className="absolute left-6 top-6 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">Featured</span>
            </div>
            <div className="p-8 md:col-span-7 md:p-10">
              <p className="text-sm font-semibold text-blue-300">Language & Indic LLMs · அறிவு LLM</p>
              <h3 className="mt-2 text-3xl font-bold text-white">ARIVU LLM</h3>
              <p className="text-blue-200">Tamil language foundation model</p>
              <p className="mt-4 text-gray-300">
                Advancing Tamil-first artificial intelligence through language understanding,
                knowledge and voice — making AI more accessible, useful and natural for Tamil speakers.
              </p>
              <p className="mt-6 text-xs font-semibold tracking-wide text-gray-400">Supported capabilities</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {capabilities.map((c) => (
                  <li key={c} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-gray-200">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs font-semibold tracking-wide text-gray-400">Key architectural highlights</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-300">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/arivu-llm" className="btn-sm bg-linear-to-t from-blue-600 to-blue-500 text-white hover:from-blue-700">
                  Open ARIVU LLM <span className="ml-1 text-blue-200">-&gt;</span>
                </Link>
                <Link href="/contact?topic=ARIVU%20LLM%20pilot%20inquiry" className="btn-sm bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
                  Partner / pilot inquiry
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      <Cta title="Explore a pilot with our research team" button="Get in touch" />
    </>
  );
}
