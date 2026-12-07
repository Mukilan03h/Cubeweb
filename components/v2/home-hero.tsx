import Image from "next/image";
import Link from "next/link";
import Mark from "@/public/brand/cube-mark.png";
import SplineScene from "./spline-scene";
import { Arrow, Button, Glass } from "./ui";

// PLACEHOLDER client names — replace with real clients (or logos) before going live.
const clients = ["Northwind Industries", "Meridian", "Kaveri Health", "Asteria Finance", "Translink", "Helix Labs", "Orbital Logistics", "Vertex Manufacturing"];

export default function HomeHero() {
  return (
    <section className="pt-24 md:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:py-16" data-reveal>
          <Link
            href="/v2/arivu-llm"
            className="group mb-8 inline-flex items-center gap-2 rounded-full bg-white py-1 pl-1 pr-3 text-sm text-gray-700 ring-1 ring-gray-200 transition hover:ring-gray-300"
          >
            <span className="rounded-full bg-gray-900 px-2 py-0.5 text-xs text-white">New</span>
            ARIVU LLM, our Tamil-first foundation model <Arrow />
          </Link>
          <h1 className="text-[3rem] leading-[1.02] text-gray-900 sm:text-[3.75rem] lg:text-[4.25rem]">
            AI that transforms businesses
            <span className="block text-gray-500">for the digital future.</span>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-gray-600">
            CubeAI Solutions empowers organizations with intelligent AI, data-driven insights and scalable digital
            solutions to drive growth and innovation.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/contact" className="group">
              Get started <Arrow />
            </Button>
            <Button href="/services" variant="ghost">
              Explore services
            </Button>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal style={{ ["--d" as string]: "150ms" }}>
          {/* Studio backdrop: soft grey light with the wordmark behind the robot */}
          <div className="relative isolate h-[540px] overflow-hidden rounded-[28px] bg-[#e6e5e1] md:h-[640px]">
            <div
              className="absolute inset-0 -z-10 [background:radial-gradient(70%_60%_at_50%_35%,#f7f6f3_0%,#e9e8e4_55%,#dcdad5_100%)]"
              aria-hidden="true"
            />
            <p
              className="pointer-events-none absolute inset-x-0 top-[38%] -z-10 select-none text-center font-inter text-[19vw] font-semibold leading-none tracking-[-0.06em] text-white/80 lg:text-[11.5rem]"
              aria-hidden="true"
            >
              CubeAI
            </p>
            <div
              className="absolute bottom-6 left-1/2 -z-10 h-10 w-2/3 -translate-x-1/2 rounded-[100%] bg-black/10 blur-2xl"
              aria-hidden="true"
            />
            {/* NEXBOT follows the cursor */}
            <SplineScene
              scene="/spline/nexbot.splinecode"
              eager
              className="absolute inset-0"
              poster={
                <Image
                  src="/spline/nexbot-poster.webp"
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-contain object-bottom"
                />
              }
            />
            <Glass className="float-slow pointer-events-none absolute bottom-4 left-4 w-[240px] md:bottom-6 md:left-6 md:w-[270px]">
              <div className="flex items-center gap-2">
                <Image src={Mark} alt="" width={22} height={22} />
                <p className="text-xs font-medium text-gray-900">ARIVU LLM</p>
                <span className="ml-auto text-[11px] text-gray-500">Illustrative</span>
              </div>
              <p className="mt-3 rounded-xl rounded-tl-sm bg-gray-100 px-3 py-2 font-tamil text-[13px] leading-snug text-gray-800">
                செயற்கை நுண்ணறிவு என்றால் என்ன?
              </p>
              <p className="mt-2 rounded-xl rounded-tr-sm bg-gray-900 px-3 py-2 text-[13px] leading-snug text-white">
                The ability of computer systems to think, learn and decide like humans.
              </p>
            </Glass>
            <Glass className="float-slower pointer-events-none absolute right-4 top-4 hidden w-[200px] sm:block md:right-6 md:top-6">
              <p className="text-xs text-gray-500">AI models deployed</p>
              <p className="mt-1 font-serif text-4xl text-gray-900">500+</p>
              <div className="mt-3 flex items-end gap-1" aria-hidden="true">
                {[30, 44, 38, 56, 50, 70, 64, 82].map((h, i) => (
                  <span key={i} className={`w-full rounded-sm ${i === 7 ? "bg-gray-900" : "bg-gray-200"}`} style={{ height: h * 0.5 }} />
                ))}
              </div>
              <p className="mt-2 text-[11px] text-gray-500">98% client satisfaction</p>
            </Glass>
            <p className="pointer-events-none absolute left-6 top-6 hidden rounded-full bg-white/70 px-3 py-1 text-[11px] text-gray-600 ring-1 ring-black/5 backdrop-blur md:block">
              Move your cursor — NEXBOT is watching
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-5 sm:px-8 md:mt-20">
        <p className="mb-6 text-center text-sm text-gray-500">Trusted by organizations across 15+ industries</p>
        <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="marquee flex shrink-0 items-center">
            {[...clients, ...clients].map((c, i) => (
              <li key={i} aria-hidden={i >= clients.length} className="mx-10 whitespace-nowrap font-serif text-2xl text-gray-400">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
