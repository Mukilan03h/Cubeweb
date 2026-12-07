import Link from "next/link";
import Parallax from "@/components/parallax";
import ArivuDemo from "@/components/arivu-demo";
import Cta from "@/components/cta";

export const metadata = {
  title: "ARIVU LLM — Tamil Language Foundation Model | CubeAI Solutions",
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

function Check({ dark = false }: { dark?: boolean }) {
  return (
    <svg className={`mt-1 shrink-0 ${dark ? "fill-blue-400" : "fill-blue-500"}`} width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M14.29 2.614a1 1 0 0 0-1.58-1.228L6.407 9.492l-3.199-3.2a1 1 0 1 0-1.414 1.415l4 4a1 1 0 0 0 1.496-.093l7-9Z" />
    </svg>
  );
}

export default function ArivuPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gray-900 pb-20 pt-36 md:pb-28 md:pt-44">
        <Parallax speed={0.4} className="pointer-events-none absolute inset-0 -z-20 flex items-center justify-center" aria-hidden="true">
          <span className="font-tamil text-[28rem] font-bold leading-none text-blue-500/10 md:text-[40rem]">அ</span>
        </Parallax>
        <Parallax speed={-0.2} className="pointer-events-none absolute -top-24 left-1/2 -z-10 -ml-[460px]" aria-hidden="true">
          <div className="h-[28rem] w-[28rem] rounded-full bg-blue-600 opacity-40 blur-[150px]" />
        </Parallax>
        <Parallax speed={0.15} className="pointer-events-none absolute bottom-0 left-1/2 -z-10 ml-[200px]" aria-hidden="true">
          <div className="h-80 w-80 rounded-full bg-sky-400 opacity-25 blur-[140px]" />
        </Parallax>
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-sm font-semibold tracking-wide text-blue-300" data-aos="zoom-y-out">
            Flagship foundation model · Sovereign Indic AI
          </p>
          <h1 className="mt-4 text-5xl font-bold text-white md:text-7xl" data-aos="zoom-y-out" data-aos-delay={100}>
            ARIVU{" "}
            <span className="bg-linear-to-r from-blue-400 via-sky-300 to-blue-200 bg-clip-text text-transparent">LLM</span>
          </h1>
          <p className="mt-3 font-tamil text-xl text-blue-100/80" data-aos="zoom-y-out" data-aos-delay={150}>
            அறிவு · Tamil Language Large Language Model
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300" data-aos="zoom-y-out" data-aos-delay={200}>
            Advancing Tamil-first artificial intelligence through language understanding, knowledge
            and voice — making AI more accessible, useful and natural for Tamil speakers.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3" data-aos="zoom-y-out" data-aos-delay={300}>
            <a href="#demo" className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700">
              Discover ARIVU LLM
            </a>
            <Link href="/contact?topic=ARIVU%20LLM%20partnership" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
              Partner with us
            </Link>
          </div>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Full-stack sovereign Tamil AI platform</p>
            <h2 className="text-3xl font-bold md:text-4xl">Intelligence that understands Tamil</h2>
            <p className="mt-4 text-lg text-gray-700">
              Indic conversational AI that understands spoken colloquial Tamil, regional dialects, and
              natural intent with low latency.
            </p>
          </div>
          <ArivuDemo />
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              ["Rich Indic morphology", "Engineered specifically for Tamil agglutinative suffixes, sandhi rules, and literary vocabulary that off-the-shelf multilingual models struggle with."],
              ["Spoken dialect ready", "Understands colloquial regional usage across Tamil Nadu and the global Tamil diaspora — enabling natural, friction-free speech interactions."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl bg-white p-6 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60">
                <h3 className="font-bold text-gray-900">{t}</h3>
                <p className="mt-2 text-gray-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="relative overflow-hidden bg-white">
        <Parallax speed={-0.15} className="pointer-events-none absolute right-0 top-0" aria-hidden="true">
          <div className="h-80 w-80 rounded-full bg-blue-400 opacity-20 blur-[120px]" />
        </Parallax>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">About ARIVU LLM</p>
              <h2 className="text-3xl font-bold md:text-4xl">Bringing Tamil’s rich depth into the AI era</h2>
              <p className="mt-4 text-lg text-gray-700">
                Tamil carries a rich literary heritage and a vibrant presence in everyday life. ARIVU
                LLM aims to bring that linguistic depth into the AI era.
              </p>
              <p className="mt-4 text-gray-600">
                The initiative focuses on Tamil vocabulary, grammar, context and practical language
                usage to support more meaningful digital experiences. It is being developed as a
                foundation for Tamil-language applications across text, knowledge access and voice.
              </p>
            </div>
            <div className="space-y-4 md:col-span-7">
              {pillars.map(([t, d], i) => (
                <div key={t} className="flex gap-5 rounded-2xl bg-gray-50 p-6 ring-1 ring-gray-200/70" data-aos="zoom-y-out" data-aos-delay={i * 100}>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-t from-blue-600 to-blue-500 font-tamil text-lg font-bold text-white shadow-lg shadow-blue-500/30">
                    {["அ", "ஆ", "இ"][i]}
                  </span>
                  <div>
                    <h3 className="font-bold text-gray-900">{t}</h3>
                    <p className="mt-1 text-gray-600">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="relative overflow-hidden bg-gray-900">
        <Parallax speed={0.25} className="pointer-events-none absolute left-1/2 top-20 -ml-[560px]" aria-hidden="true">
          <div className="h-96 w-96 rounded-full bg-blue-600 opacity-30 blur-[150px]" />
        </Parallax>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-400">Key capabilities</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">Engineered for the full depth of Tamil</h2>
            <p className="mt-4 text-lg text-gray-400">
              Five purpose-built capabilities bridging authentic language understanding, fluent text
              generation, voice experiences, and verified document grounding.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <article
                key={c.title}
                className={`rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm ${i === 0 ? "lg:col-span-2" : ""}`}
                data-aos="zoom-y-out"
                data-aos-delay={(i % 3) * 100}
              >
                <p className="text-xs font-semibold tracking-wide text-sky-300">{c.tag}</p>
                <h3 className="mt-2 text-xl font-bold text-white">{c.title}</h3>
                <p className="text-sm text-blue-300">{c.sub}</p>
                <p className="mt-3 text-gray-300">{c.text}</p>
                {c.quote && <p className="mt-4 rounded-xl bg-gray-900/60 p-4 font-tamil text-blue-100">{c.quote}</p>}
                <ul className="mt-4 space-y-2 text-sm text-gray-300">
                  {c.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <Check dark />
                      {p}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Real-world impact</p>
            <h2 className="text-3xl font-bold md:text-4xl">Where ARIVU LLM can make a difference</h2>
            <p className="mt-4 text-lg text-gray-700">Empowering diverse sectors through practical, culturally authentic Tamil AI.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {impact.map(([tag, t, d, x], i) => (
              <article key={t} className="flex flex-col rounded-2xl bg-white p-6 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60" data-aos="zoom-y-out" data-aos-delay={(i % 3) * 100}>
                <p className="text-xs font-semibold tracking-wide text-blue-600">{tag}</p>
                <h3 className="mt-2 text-lg font-bold text-gray-900">{t}</h3>
                <p className="mt-2 text-sm text-gray-600">{d}</p>
                <p className="mt-auto flex gap-2 pt-4 text-sm font-medium text-gray-800">
                  <Check />
                  {x}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Our process</p>
            <h2 className="text-3xl font-bold md:text-4xl">Our development approach</h2>
            <p className="mt-4 text-lg text-gray-700">
              Tamil-language data preparation, model development, evaluation and application
              engineering — with careful curation, language-specific testing, responsible evaluation
              and feedback from real-world use cases.
            </p>
          </div>
          <ol className="relative grid gap-8 md:grid-cols-4">
            <div className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-linear-to-r from-blue-500/0 via-blue-500 to-blue-500/0 md:block" aria-hidden="true" />
            {steps.map(([t, d], i) => (
              <li key={t} className="relative text-center" data-aos="zoom-y-out" data-aos-delay={i * 120}>
                <span className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-t from-blue-600 to-blue-500 text-sm font-bold text-white shadow-lg shadow-blue-500/40 ring-4 ring-white">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-gray-900">{t}</h3>
                <p className="mt-2 text-sm text-gray-600">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-12 max-w-3xl text-center text-gray-600">
            The model can be complemented by retrieval-augmented generation (RAG), trusted knowledge
            sources and speech technologies to deliver complete Tamil AI experiences.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-3xl px-4 pt-16 text-center sm:px-6 md:pt-24">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Accessible AI for everyone</p>
          <h2 className="text-3xl font-bold md:text-4xl">Building a Tamil-ready AI future</h2>
          <p className="mt-4 text-lg text-gray-700">
            We believe language should never be a barrier to innovation. With ARIVU LLM, we aim to
            contribute to a future where people can access and use AI in Tamil — supporting more
            inclusive, relevant and accessible digital experiences. Connect with us to explore
            collaboration, pilot applications and Tamil AI solutions.
          </p>
          <p className="mx-auto mt-6 max-w-2xl rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-900 ring-1 ring-blue-100">
            <strong>Development status:</strong> ARIVU LLM is in active research and foundational
            pilot validation. Capabilities, dialect coverage, and benchmark results are continually
            verified as development progresses.
          </p>
        </div>
      </section>
      <Cta title="Talk to our team about ARIVU LLM" button="Partner with us" />
    </>
  );
}
