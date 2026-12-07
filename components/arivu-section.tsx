import Link from "next/link";
import Parallax from "@/components/parallax";

const capabilities = [
  "Language Understanding",
  "Text Generation",
  "Voice Experiences",
  "Knowledge RAG",
  "Domain Adaptation",
];

const impact = [
  ["Education", "Learning in your mother tongue"],
  ["Public services", "Clear civic & welfare support"],
  ["Enterprise", "Instant business knowledge search"],
  ["Culture & content", "Preserving heritage, creative tools"],
  ["Voice interfaces", "Hands-free voice assistants"],
];

export default function ArivuSection() {
  return (
    <section id="arivu" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-12 py-12 md:grid-cols-2 md:py-24">
          {/* Copy */}
          <div data-aos="zoom-y-out">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">
              Tamil language foundation model
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              ARIVU LLM —{" "}
              <span className="bg-linear-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">
                intelligence that understands Tamil
              </span>
            </h2>
            <p className="mt-4 text-lg text-gray-700">
              Advancing Tamil-first artificial intelligence through language understanding,
              knowledge and voice—making AI more accessible, useful and natural for Tamil speakers.
            </p>
            <p className="mt-3 text-gray-600">
              ARIVU LLM is our Tamil-focused Large Language Model initiative, designed to
              understand, process and generate Tamil with greater linguistic awareness.
            </p>
            <ul className="mt-6 grid gap-2 text-gray-800 sm:grid-cols-2">
              {capabilities.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <svg className="shrink-0 fill-blue-500" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M14.29 2.614a1 1 0 0 0-1.58-1.228L6.407 9.492l-3.199-3.2a1 1 0 1 0-1.414 1.415l4 4a1 1 0 0 0 1.496-.093l7-9Z" />
                  </svg>
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700"
              >
                Partner with us
              </Link>
              <a
                href="https://www.cubeaisolutions.com/arivu-llm"
                target="_blank"
                rel="noreferrer"
                className="btn bg-white text-gray-800 shadow-sm hover:bg-gray-50"
              >
                Discover ARIVU LLM
              </a>
            </div>
          </div>

          {/* Visual: layered glyph with parallax depth */}
          <div className="relative mx-auto aspect-square w-full max-w-md" aria-hidden="true">
            <Parallax speed={0.18} className="absolute inset-0">
              <div className="absolute inset-6 rounded-full bg-linear-to-tr from-blue-600 to-sky-400 opacity-40 blur-[90px]" />
            </Parallax>
            <div className="absolute inset-8 overflow-hidden rounded-[2.5rem] bg-gray-900 shadow-2xl shadow-blue-900/30 ring-1 ring-white/10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,var(--color-blue-600),transparent_65%)] opacity-60" />
              <Parallax speed={-0.06} className="absolute inset-x-0 top-0 bottom-20 flex items-center justify-center">
                <span className="font-tamil text-[9rem] font-bold leading-none text-white/95 drop-shadow-[0_0_40px_rgba(59,130,246,.8)] md:text-[11rem]">
                  அ
                </span>
              </Parallax>
              <p className="absolute inset-x-6 bottom-6 z-10 text-center font-tamil text-sm text-blue-100/80">
                “கொஞ்சம் எளிமையா, அன்றாட பேச்சு வழக்கில் புரிய வைக்க முடியுமா?”
              </p>
            </div>
            <Parallax speed={-0.3} className="absolute -left-2 top-16">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-lg ring-1 ring-gray-200">
                <span className="h-2 w-2 rounded-full bg-blue-500" /> Colloquial & literary
              </span>
            </Parallax>
            <Parallax speed={-0.45} className="absolute -right-2 top-1/2">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-lg ring-1 ring-gray-200">
                <span className="h-2 w-2 rounded-full bg-sky-400" /> Verified RAG
              </span>
            </Parallax>
            <Parallax speed={-0.2} className="absolute bottom-36 -left-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-800 shadow-lg ring-1 ring-gray-200">
                <span className="h-2 w-2 rounded-full bg-blue-600" /> ASR + TTS voice
              </span>
            </Parallax>
          </div>
        </div>

        {/* Impact strip */}
        <div className="grid gap-px overflow-hidden rounded-2xl bg-gray-200/70 ring-1 ring-gray-200/70 sm:grid-cols-2 lg:grid-cols-5">
          {impact.map(([title, text], i) => (
            <div key={title} className="bg-white p-5" data-aos="zoom-y-out" data-aos-delay={i * 80}>
              <p className="text-sm font-semibold text-gray-900">{title}</p>
              <p className="mt-1 text-sm text-gray-600">{text}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-xs text-gray-500">
          ARIVU LLM is in active research and foundational pilot validation.
        </p>
      </div>
    </section>
  );
}
