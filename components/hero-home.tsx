import Image from "next/image";
import PageIllustration from "@/components/page-illustration";
import CubeMark from "@/public/brand/cube-mark.png";

// PLACEHOLDER client names — replace with real clients (or logo images) before going live.
const clients = [
  "Northwind Industries",
  "MERIDIAN",
  "Kaveri Health",
  "Asteria Finance",
  "TRANSLINK",
  "Helix Labs",
  "Orbital Logistics",
  "Vertex Manufacturing",
];

export default function HeroHome() {
  return (
    <section className="relative">
      <PageIllustration />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero content */}
        <div className="pb-12 pt-32 md:pb-20 md:pt-40">
          {/* Section header */}
          <div className="pb-12 text-center md:pb-16">
            <div
              className="mb-6 border-y [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1]"
              data-aos="zoom-y-out"
            >
              <a
                href="/arivu-llm"
                className="group inline-flex items-center gap-2 py-1.5 text-sm font-medium text-gray-700"
              >
                <Image src={CubeMark} width={20} height={20} alt="" />
                <span>
                  New: <span className="text-blue-600">ARIVU LLM</span> — our
                  Tamil-first foundation model
                </span>
                <span className="shrink-0 whitespace-nowrap text-blue-500 transition-transform group-hover:translate-x-0.5">
                  -&gt;
                </span>
              </a>
            </div>
            <h1
              className="mb-6 border-y text-5xl font-bold [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] md:text-6xl"
              data-aos="zoom-y-out"
              data-aos-delay={150}
            >
              AI solutions that transform <br className="max-lg:hidden" />
              <span className="bg-linear-to-r from-blue-600 via-blue-500 to-sky-400 bg-clip-text text-transparent">
                businesses
              </span>{" "}
              for the digital future
            </h1>
            <div className="mx-auto max-w-3xl">
              <p
                className="mb-8 text-lg text-gray-700"
                data-aos="zoom-y-out"
                data-aos-delay={300}
              >
                CubeAI Solutions empowers organizations with intelligent AI,
                data-driven insights and scalable digital solutions to drive
                growth and innovation.
              </p>
              <div className="relative before:absolute before:inset-0 before:border-y before:[border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1]">
                <div
                  className="mx-auto max-w-xs sm:flex sm:max-w-none sm:justify-center"
                  data-aos="zoom-y-out"
                  data-aos-delay={450}
                >
                  <a
                    className="btn group mb-4 w-full bg-linear-to-t from-blue-600 to-blue-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-sm hover:bg-[length:100%_150%] sm:mb-0 sm:w-auto"
                    href="/contact"
                  >
                    <span className="relative inline-flex items-center">
                      Get Started{" "}
                      <span className="ml-1 tracking-normal text-blue-200 transition-transform group-hover:translate-x-0.5">
                        -&gt;
                      </span>
                    </span>
                  </a>
                  <a
                    className="btn w-full bg-white text-gray-800 shadow-sm hover:bg-gray-50 sm:ml-4 sm:w-auto"
                    href="/services"
                  >
                    Our Services
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Hero image: ARIVU console */}
          <div
            className="mx-auto max-w-3xl"
            data-aos="zoom-y-out"
            data-aos-delay={600}
          >
            <div className="relative aspect-video rounded-2xl bg-gray-900 px-5 py-3 shadow-xl before:pointer-events-none before:absolute before:-inset-5 before:border-y before:[border-image:linear-gradient(to_right,transparent,--theme(--color-slate-300/.8),transparent)1] after:absolute after:-inset-5 after:-z-10 after:border-x after:[border-image:linear-gradient(to_bottom,transparent,--theme(--color-slate-300/.8),transparent)1]">
              <div className="relative mb-8 flex items-center justify-between before:block before:h-[9px] before:w-[41px] before:bg-[length:16px_9px] before:[background-image:radial-gradient(circle_at_4.5px_4.5px,var(--color-gray-600)_4.5px,transparent_0)] after:w-[41px]">
                <span className="text-[13px] font-medium text-white">
                  ARIVU LLM · illustrative session
                </span>
              </div>
              <div className="font-mono text-sm text-gray-500 md:text-base [&_span]:opacity-0">
                <span className="animate-[code-1_10s_infinite] text-gray-200">
                  &gt; ask arivu
                </span>{" "}
                <span className="animate-[code-2_10s_infinite] font-tamil text-blue-300">
                  &quot;செயற்கை நுண்ணறிவு என்றால் என்ன?&quot;
                </span>
                <br />
                <span className="animate-[code-3_10s_infinite]">
                  (What is artificial intelligence?)
                </span>
                <br />
                <br />
                <span className="animate-[code-4_10s_infinite] font-tamil text-gray-200">
                  செயற்கை நுண்ணறிவு என்பது மனிதனைப் போல சிந்தித்து,
                  கற்றுக்கொண்டு, முடிவெடுக்கும் கணினி அமைப்புகளின் திறன்.
                </span>
                <br />
                <span className="animate-[code-5_10s_infinite]">
                  (The ability of computer systems to think, learn and decide
                  like humans.)
                </span>
                <br />
                <br />
                <span className="animate-[code-6_10s_infinite] text-blue-400">
                  ✓ Language understanding · Text generation · Voice
                </span>
              </div>
            </div>
          </div>

          {/* Clients */}
          <div className="mt-16 md:mt-20" data-aos="zoom-y-out">
            <p className="mb-6 text-center text-sm font-medium text-gray-500">
              Trusted by organizations across 15+ industries
            </p>
            <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent_8px,#000_15%,#000_85%,transparent_100%)]">
              {[0, 1].map((k) => (
                <ul
                  key={k}
                  aria-hidden={k === 1}
                  className="flex shrink-0 animate-[infinite-scroll_40s_linear_infinite] items-center"
                >
                  {clients.map((c) => (
                    <li
                      key={c}
                      className="mx-8 whitespace-nowrap text-xl font-bold text-gray-400/80"
                    >
                      {c}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
