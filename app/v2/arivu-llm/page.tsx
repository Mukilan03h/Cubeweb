import ArivuDemo from "@/components/v2/arivu-demo";
import Cta from "@/components/v2/cta";
import SplineScene from "@/components/v2/spline-scene";
import Image from "next/image";
import Genkub from "@/public/spline/genkub-poster.webp";
import { Arrow, Button, Check, Eyebrow, Glass, SectionHead, Stage } from "@/components/v2/ui";

export const metadata = {
  title: "ARIVU LLM — Tamil Language Foundation Model",
  description:
    "ARIVU LLM advances Tamil-first artificial intelligence through language understanding, knowledge and voice — making AI more accessible, useful and natural for Tamil speakers.",
};

const pillars = [
  ["Tamil vocabulary & grammar", "Understands the natural structure of Tamil words and suffixes, ensuring responses reflect genuine linguistic awareness rather than machine translation."],
  ["Everyday practical context", "Connects classical Tamil depth with modern real-world usage, so questions from people in education, business, and public services are naturally resolved."],
  ["Text, knowledge & voice foundation", "Developed as an all-in-one foundation for conversational chat, knowledge retrieval across Tamil documents, and seamless voice experiences."],
];

const capabilities = [
  {
    tag: "Core foundation",
    title: "Tamil language understanding",
    sub: "Deep comprehension",
    text: "Interpret Tamil questions, instructions and context, including everyday language usage. Balances classical literary grammar with contemporary spoken usage across Tamil Nadu and global communities.",
    quote: "“கொஞ்சம் எளிமையா, அன்றாட பேச்சு வழக்கில் புரிய வைக்க முடியுமா?”",
    points: ["Colloquial & literary dialects", "Idiomatic & cultural semantics", "Instruction following"],
  },
  {
    tag: "Voice AI",
    title: "Tamil voice experiences",
    sub: "Speech-to-speech integration",
    text: "Enable voice-based interactions when integrated with speech recognition (ASR) and text-to-speech (TTS) technologies for natural, hands-free engagement.",
    points: ["Conversational voice assistance", "Accurate acoustic pronunciation", "Accessible hands-free services"],
  },
  {
    tag: "Generation",
    title: "Tamil text generation",
    sub: "Drafting, summarising & rewriting",
    text: "Generate relevant Tamil responses and assist with drafting, summarising and rewriting with natural flow and proper grammatical syntax.",
    points: ["Grammatically cohesive drafting", "Concise summaries of complex texts", "Tone-adaptive generative output"],
  },
  {
    tag: "Verified RAG",
    title: "Knowledge-grounded responses",
    sub: "Context-aware trusted answers",
    text: "Connect to trusted Tamil documents and knowledge sources to provide context-aware, verifiable answers with source attribution.",
    points: ["Direct citation of source materials", "Hallucination prevention safeguards", "Secure enterprise knowledge access"],
  },
  {
    tag: "Adaptation",
    title: "Domain adaptation",
    sub: "Tailored vertical applications",
    text: "Support tailored applications for education, public services, enterprise knowledge, and other domain-specific needs.",
    points: ["Domain vocabulary & ontology tuning", "Lightweight edge & cloud deployment", "Modular fine-tuning pipelines"],
  },
];

const impact = [
  ["Education", "Learning in your mother tongue", "Tamil learning assistants, study support and access to educational content. Help students understand STEM subjects and literature through patient Tamil guidance.", "Study companions & concept explainers"],
  ["Public services", "Clear civic & welfare support", "Tamil-language information access and citizen-support experiences. Help citizens discover government schemes, understand eligibility criteria, and complete applications.", "Simple explanations of welfare programs"],
  ["Enterprise", "Instant business knowledge search", "Search and question-answering across Tamil documents, policies and organisational knowledge. Search company manuals and product catalogs in natural Tamil.", "Internal team search & customer support"],
  ["Culture & content", "Preserving heritage & creative tools", "Tools to work with Tamil text, language resources and digital content for authors, editors, and cultural archives to transcribe and index.", "Literature indexing & creative drafting"],
  ["Voice interfaces", "Hands-free voice assistants", "Natural Tamil interactions for accessible, hands-free services. Anyone can access digital services simply by talking, removing literacy barriers.", "Spoken interactive kiosks & call centers"],
];

const steps = [
  ["Data preparation & curation", "Carefully curating diverse Tamil books, verified knowledge articles, news archives, and conversational speech, while filtering out low-quality machine translations."],
  ["Model development & tokenizer", "Training foundational architectures with custom tokenization that captures agglutinative grammar and morphology efficiently for faster, clearer inference."],
  ["Language-specific evaluation", "Native Tamil speakers, linguists, and domain specialists review model responses to ensure factual precision, safety, and cultural grounding."],
  ["Application engineering & RAG", "Deploying retrieval-augmented generation (RAG) with trusted knowledge sources, low-latency API endpoints, and natural speech synthesis integrations."],
];

export default function ArivuPage() {
  return (
    <>
      <section className="pt-28 md:pt-36">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6" data-reveal>
            <Eyebrow className="mb-6">Flagship foundation model · Sovereign Indic AI</Eyebrow>
            <h1 className="text-[3.25rem] leading-[1.02] text-gray-900 md:text-[5rem]">
              ARIVU <span className="text-gray-500">LLM</span>
            </h1>
            <p className="mt-3 font-tamil text-xl text-gray-600">அறிவு · Tamil Language Large Language Model</p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
              Advancing Tamil-first artificial intelligence through language understanding, knowledge and voice — making AI
              more accessible, useful and natural for Tamil speakers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#demo" className="group">
                Discover ARIVU LLM <Arrow />
              </Button>
              <Button href="/contact?topic=ARIVU%20LLM%20partnership" variant="ghost">
                Partner with us
              </Button>
            </div>
          </div>
          <div className="lg:col-span-6" data-reveal style={{ ["--d" as string]: "150ms" }}>
            <Stage className="h-[460px] md:h-[540px]">
              <p
                className="pointer-events-none absolute inset-x-0 top-[30%] -z-10 select-none text-center font-tamil text-[16rem] font-bold leading-none text-white/80"
                aria-hidden="true"
              >
                அ
              </p>
              {/* GENKUB, the greeting voice agent */}
              <SplineScene
                scene="/spline/genkub.splinecode"
                className="absolute inset-0"
                poster={<Image src={Genkub} alt="" fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-contain" />}
              />
              <Glass className="float-slow pointer-events-none absolute bottom-5 left-5 w-[260px] md:w-[290px]">
                <p className="text-xs text-gray-500">Voice agent · Illustrative</p>
                <p className="mt-2 rounded-xl rounded-tl-sm bg-gray-100 px-3 py-2 font-tamil text-[13px] leading-snug text-gray-900">
                  வணக்கம்! உங்கள் கார்ட்டில் சில பொருட்கள் உள்ளன. அவற்றை ஆர்டர் செய்து முடிக்க உதவலாமா?
                </p>
                <p className="mt-1.5 text-[11px] text-gray-500">Hi, I noticed you left a few items in your cart.</p>
              </Glass>
            </Stage>
          </div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Full-stack sovereign Tamil AI platform"
            lead="Intelligence that"
            muted="understands Tamil."
            text="Indic conversational AI that understands spoken colloquial Tamil, regional dialects, and natural intent with low latency."
          />
          <ArivuDemo />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              ["Rich Indic morphology", "Engineered specifically for Tamil agglutinative suffixes, sandhi rules, and literary vocabulary that off-the-shelf multilingual models struggle with."],
              ["Spoken dialect ready", "Understands colloquial regional usage across Tamil Nadu and the global Tamil diaspora — enabling natural, friction-free speech interactions."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-3xl p-8 ring-1 ring-gray-200" data-reveal>
                <p className="font-serif text-2xl text-gray-900">{t}</p>
                <p className="mt-2 text-gray-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionHead eyebrow="About ARIVU LLM" lead="Bringing Tamil’s rich depth" muted="into the AI era." />
            <p className="-mt-6 text-lg text-gray-600">
              Tamil carries a rich literary heritage and a vibrant presence in everyday life. ARIVU LLM aims to bring that
              linguistic depth into the AI era.
            </p>
            <p className="mt-4 text-gray-600">
              The initiative focuses on Tamil vocabulary, grammar, context and practical language usage to support more
              meaningful digital experiences. It is being developed as a foundation for Tamil-language applications across
              text, knowledge access and voice.
            </p>
          </div>
          <div className="space-y-3 lg:col-span-7">
            {pillars.map(([t, d], i) => (
              <div key={t} className="flex gap-5 rounded-3xl bg-gray-50 p-6 ring-1 ring-gray-200" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gray-900 font-tamil text-lg text-white">
                  {["அ", "ஆ", "இ"][i]}
                </span>
                <div>
                  <p className="text-lg text-gray-900">{t}</p>
                  <p className="mt-1 text-gray-600">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Key capabilities"
            lead="Engineered for the"
            muted="full depth of Tamil."
            text="Five purpose-built capabilities bridging authentic language understanding, fluent text generation, voice experiences, and verified document grounding."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <article
                key={c.title}
                className={`rounded-3xl bg-gray-100 p-8 ${i === 0 ? "lg:col-span-2" : ""}`}
                data-reveal
                style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}
              >
                <p className="text-xs text-gray-500">{c.tag}</p>
                <h3 className="mt-2 font-serif text-3xl text-gray-900">{c.title}</h3>
                <p className="text-gray-500">{c.sub}</p>
                <p className="mt-4 text-gray-700">{c.text}</p>
                {c.quote && <p className="mt-5 rounded-2xl bg-white p-4 font-tamil text-gray-900 ring-1 ring-gray-200">{c.quote}</p>}
                <ul className="mt-5 space-y-2">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-gray-800">
                      <Check className="text-emerald-600" />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Real-world impact"
            lead="Where ARIVU LLM"
            muted="can make a difference."
            text="Empowering diverse sectors through practical, culturally authentic Tamil AI."
          />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {impact.map(([tag, t, d, x], i) => (
              <article key={t} className="flex flex-col rounded-3xl p-8 ring-1 ring-gray-200" data-reveal style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
                <p className="text-xs text-gray-500">{tag}</p>
                <h3 className="mt-2 font-serif text-2xl text-gray-900">{t}</h3>
                <p className="mt-3 text-sm text-gray-600">{d}</p>
                <p className="mt-auto flex gap-2 pt-5 text-sm text-gray-900">
                  <Check className="text-emerald-600" />
                  {x}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Our process"
            lead="Our development"
            muted="approach."
            text="Tamil-language data preparation, model development, evaluation and application engineering — with careful curation, language-specific testing, responsible evaluation and feedback from real-world use cases."
          />
          <ol className="grid gap-4 md:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="rounded-3xl bg-gray-50 p-7 ring-1 ring-gray-200" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
                <span className="font-serif text-3xl text-gray-400">0{i + 1}</span>
                <p className="mt-6 text-lg text-gray-900">{t}</p>
                <p className="mt-2 text-sm text-gray-600">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 max-w-3xl text-gray-600" data-reveal>
            The model can be complemented by retrieval-augmented generation (RAG), trusted knowledge sources and speech
            technologies to deliver complete Tamil AI experiences.
          </p>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 text-center sm:px-8" data-reveal>
          <Eyebrow>Accessible AI for everyone</Eyebrow>
          <h2 className="mt-5 text-[2.5rem] leading-tight text-gray-900 md:text-[3.25rem]">Building a Tamil-ready AI future</h2>
          <p className="mt-5 text-lg text-gray-600">
            We believe language should never be a barrier to innovation. With ARIVU LLM, we aim to contribute to a future where
            people can access and use AI in Tamil — supporting more inclusive, relevant and accessible digital experiences.
            Connect with us to explore collaboration, pilot applications and Tamil AI solutions.
          </p>
          <p className="mx-auto mt-8 max-w-2xl rounded-2xl bg-gray-100 px-5 py-4 text-sm text-gray-700">
            <span className="text-gray-900">Development status:</span> ARIVU LLM is in active research and foundational pilot
            validation. Capabilities, dialect coverage, and benchmark results are continually verified as development progresses.
          </p>
        </div>
      </section>

      <Cta lead="Talk to our team" muted="about ARIVU LLM." button="Partner with us" href="/contact?topic=ARIVU%20LLM%20partnership" />
    </>
  );
}
