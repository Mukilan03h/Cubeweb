import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { Arrow, Button, Check, SectionHead, Stage } from "@/components/v2/ui";

export const metadata = {
  title: "Sovereign & Indic Foundation Models",
  description: "Linguistic-first, culturally authentic foundation models from CubeAI Research & Labs, led by ARIVU LLM for Tamil.",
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
        lead="Sovereign & Indic"
        muted="foundation models."
        text="Pioneering linguistic-first, culturally authentic foundation models — designed from the ground up to bring advanced generative AI, knowledge grounding, and voice to Indic languages."
        image="/img/ins-llm.webp"
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Flagship Indic language model"
            lead="Research engineered"
            muted="for depth and nuance."
            text="Our core foundation model research is engineered for rich morphological depth, dialectal nuance, and enterprise deployment."
          />

          <article className="grid gap-6 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-12" data-reveal>
            <Stage className="flex min-h-[360px] items-center justify-center rounded-[26px] lg:col-span-5">
              <span className="font-tamil text-[11rem] font-bold leading-none text-gray-900">அ</span>
              <span className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs text-gray-700 ring-1 ring-black/5">Featured</span>
            </Stage>
            <div className="p-6 md:p-10 lg:col-span-7">
              <p className="text-sm text-gray-500">Language & Indic LLMs · அறிவு LLM</p>
              <h2 className="mt-2 text-5xl text-gray-900">ARIVU LLM</h2>
              <p className="text-lg text-gray-500">Tamil language foundation model</p>
              <p className="mt-5 text-gray-600">
                Advancing Tamil-first artificial intelligence through language understanding, knowledge and voice — making AI more
                accessible, useful and natural for Tamil speakers.
              </p>
              <p className="mt-6 text-sm text-gray-500">Supported capabilities</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {capabilities.map((c) => (
                  <li key={c} className="rounded-full bg-white px-3 py-1 text-sm text-gray-700 ring-1 ring-gray-200">
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-gray-500">Key architectural highlights</p>
              <ul className="mt-3 space-y-2">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-gray-800">
                    <Check className="text-emerald-600" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/arivu-llm" className="group">
                  Open ARIVU LLM <Arrow />
                </Button>
                <Button href="/contact?topic=ARIVU%20LLM%20pilot%20inquiry" variant="ghost">
                  Partner / pilot inquiry
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <Cta lead="Explore a pilot" muted="with our research team." button="Get in touch" />
    </>
  );
}
