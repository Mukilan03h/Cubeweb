import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import Cta from "@/components/cta";

export const metadata = {
  title: "About — CubeAI Solutions",
  description:
    "Enterprise AI & agentic automation solutions for the future. Our mission, vision, recognition and team.",
};

const mission = [
  "Automate with precision using AI-powered tools",
  "Adapt to changing markets instantly with data analytics",
  "Accelerate growth through AI-driven decision-making",
  "Achieve sustainable business productivity using AI automation",
];

const vision = [
  "Enterprises use autonomous AI agents for operational excellence",
  "Generative AI fuels creativity, innovation, and growth",
  "Human expertise and AI precision work together for sustainable progress",
  "Every organization gains the tools to thrive in the AI-driven economy",
];

const honours = [
  { title: "Best AI Company of the Year 2025", text: "Recognized for leading AI innovation across industries.", image: "/img/about-award.webp" },
  { title: "Our Honours", text: "Celebrated for outstanding contributions to AI technology.", image: "/img/about-campus.webp" },
  { title: "Joint Venture", text: "Acknowledged for strategic AI partnerships driving innovation.", image: "/img/about-jv.webp" },
];

const teams = [
  ["AI Researchers", "Our AI research division pioneers advancements in Agentic AI, deep learning, natural language processing, and generative AI. They develop intelligent models that think, plan, and act autonomously, enabling next-generation enterprise applications."],
  ["Software Engineers", "Our software engineering team turns complex ideas into scalable, high-performance AI automation tools. From IoT-enabled automation systems to generative AI-powered analytics platforms, they build solutions that adapt, learn, and evolve with your business."],
  ["Business Consultants", "Our AI business consultants bridge the gap between technology and business strategy. They design AI-driven transformation roadmaps that maximize ROI, streamline processes, and unlock new revenue streams through enterprise AI solutions."],
];

const culture = [
  ["People first", "Our team comprises dedicated experts who are deeply committed to providing value and ensuring customer satisfaction. We take care of our team, and our team takes care of our customers."],
  ["Engaging work", "Projects infused with energy, creativity, and engagement, so every team member finds their work interesting and motivating."],
  ["Relationships beyond projects", "Connections with clients, partners, and stakeholders built on trust and collaboration — not transactions."],
  ["Innovation through collaboration", "The best AI solutions emerge from collaborative partnerships between our team and our clients."],
];

function Check() {
  return (
    <svg className="mt-1 shrink-0 fill-blue-500" width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M14.29 2.614a1 1 0 0 0-1.58-1.228L6.407 9.492l-3.199-3.2a1 1 0 1 0-1.414 1.415l4 4a1 1 0 0 0 1.496-.093l7-9Z" />
    </svg>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our AI journey"
        title="Enterprise AI & agentic automation"
        accent="for the future"
        text="We lead the transformation from conventional AI to Agentic AI — building self-directed, intelligent systems that autonomously analyze, decide, and act to achieve enterprise goals."
        image="/img/about-team.webp"
      />

      {/* Intro with parallax photo */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
            <div data-aos="zoom-y-out">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">About CubeAI Solutions</p>
              <h2 className="text-3xl font-bold md:text-4xl">Redefining what’s possible with AI</h2>
              <p className="mt-4 text-lg text-gray-700">
                CubeAI Solutions is a technology-driven company specializing in artificial
                intelligence, machine learning, and data analytics. We help businesses unlock the
                power of data through intelligent automation, predictive analytics, and custom AI
                solutions tailored to real-world challenges.
              </p>
              <p className="mt-4 text-gray-600">
                From generative AI innovations to AI automation tools, we are redefining what’s
                possible for industries worldwide.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-gray-200 pt-6">
                {[["100+", "Team members"], ["70+", "Projects"], ["50+", "Collaborations"]].map(([n, l]) => (
                  <div key={l}>
                    <dd className="bg-linear-to-r from-blue-600 to-sky-400 bg-clip-text text-3xl font-bold text-transparent">{n}</dd>
                    <dt className="text-sm text-gray-600">{l}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative" data-aos="zoom-y-out" data-aos-delay={100}>
              <Parallax speed={0.15} className="absolute -inset-6 -z-10" aria-hidden="true">
                <div className="h-full w-full rounded-[2rem] bg-linear-to-tr from-blue-600/40 to-sky-400/30 blur-2xl" />
              </Parallax>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                <Parallax speed={0.1} className="absolute -inset-y-[12%] inset-x-0">
                  <Image src="/img/about-team.webp" alt="CubeAI Solutions team driving AI innovation" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                </Parallax>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="relative overflow-hidden bg-gray-900">
        <Parallax speed={0.25} className="pointer-events-none absolute left-1/2 top-0 -ml-[560px]" aria-hidden="true">
          <div className="h-96 w-96 rounded-full bg-blue-600 opacity-30 blur-[150px]" />
        </Parallax>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-16 md:py-24">
            <h2 className="mb-12 text-center text-3xl font-bold text-white md:text-4xl">
              Our mission and vision for AI innovation
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {[
                ["Our mission", "To revolutionize industries by integrating Agentic AI, generative AI, and intelligent automation into every layer of enterprise operations. We aim to empower organizations to:", mission],
                ["Our vision", "To become the global leader in Agentic AI innovation, enabling businesses to operate as intelligent, adaptive ecosystems in the Industry 4.0 and Industry 5.0 era. We envision a world where:", vision],
              ].map(([title, text, list], i) => (
                <div key={title as string} className="rounded-2xl bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur-sm" data-aos="zoom-y-out" data-aos-delay={i * 120}>
                  <h3 className="text-xl font-bold text-white">{title as string}</h3>
                  <p className="mt-3 text-gray-400">{text as string}</p>
                  <ul className="mt-5 space-y-3 text-gray-200">
                    {(list as string[]).map((x) => (
                      <li key={x} className="flex gap-2">
                        <Check />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hall of excellence */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-16 md:py-24">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Hall of excellence</p>
              <h2 className="text-3xl font-bold md:text-4xl">Innovation, recognition, and industry leadership</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {honours.map((h, i) => (
                <figure key={h.title} className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60" data-aos="zoom-y-out" data-aos-delay={i * 100}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Parallax speed={0.08 + i * 0.04} className="absolute -inset-y-[15%] inset-x-0">
                      <Image src={h.image} alt={h.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </Parallax>
                  </div>
                  <figcaption className="p-5">
                    <h3 className="font-bold text-gray-900">{h.title}</h3>
                    <p className="mt-1 text-sm text-gray-600">{h.text}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pb-16 md:pb-24">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Our people</p>
              <h2 className="text-3xl font-bold md:text-4xl">Our AI experts & engineers</h2>
              <p className="mt-4 text-lg text-gray-700">
                A diverse team of AI specialists, engineers, and consultants with expertise in
                Agentic AI, generative AI, and intelligent automation.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-2xl bg-gray-200/70 ring-1 ring-gray-200/70 md:grid-cols-3">
              {teams.map(([title, text]) => (
                <div key={title} className="bg-white p-7">
                  <h3 className="font-bold text-gray-900">{title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{text}</p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {culture.map(([title, text], i) => (
                <div key={title} data-aos="zoom-y-out" data-aos-delay={i * 80}>
                  <span className="block h-1 w-10 rounded-full bg-linear-to-r from-blue-600 to-sky-400" />
                  <h3 className="mt-4 font-bold text-gray-900">{title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Link href="/opportunities#openings" className="btn bg-white text-gray-800 shadow-sm hover:bg-gray-50">
                Join our team <span className="ml-1 text-blue-500">-&gt;</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Cta title="Connect with our award-winning team" button="Partner with us" />
    </>
  );
}
