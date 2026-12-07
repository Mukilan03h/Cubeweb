import Image from "next/image";
import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { Arrow, Button, Check, SectionHead } from "@/components/v2/ui";

export const metadata = {
  title: "About",
  description: "Enterprise AI & agentic automation solutions for the future. Our mission, vision, recognition and team.",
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

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our AI journey"
        lead="Enterprise AI & agentic automation"
        muted="for the future."
        text="We lead the transformation from conventional AI to Agentic AI — building self-directed, intelligent systems that autonomously analyze, decide, and act to achieve enterprise goals."
        image="/img/about-team.webp"
        imageAlt="CubeAI Solutions team"
        actions={
          <>
            <Button href="/contact" className="group">
              Partner with us <Arrow />
            </Button>
            <Button href="/careers" variant="ghost">
              Join our team
            </Button>
          </>
        }
      />

      <section className="py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5" data-reveal>
            <SectionHead eyebrow="About CubeAI Solutions" lead="Redefining what’s possible" muted="with AI." />
          </div>
          <div className="lg:col-span-7" data-reveal>
            <p className="font-serif text-2xl leading-snug text-gray-900 md:text-3xl">
              CubeAI Solutions is a technology-driven company specializing in artificial intelligence, machine learning, and data
              analytics. We help businesses unlock the power of data through intelligent automation, predictive analytics, and
              custom AI solutions tailored to real-world challenges.
            </p>
            <p className="mt-6 text-lg text-gray-600">
              From generative AI innovations to AI automation tools, we are redefining what’s possible for industries worldwide.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-gray-200 pt-8">
              {[["100+", "Team members"], ["70+", "Projects"], ["50+", "Collaborations"]].map(([n, l]) => (
                <div key={l}>
                  <dd className="font-serif text-5xl text-gray-900">{n}</dd>
                  <dt className="mt-1 text-sm text-gray-500">{l}</dt>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead center eyebrow="Mission & vision" lead="Our mission and vision" muted="for AI innovation." />
          <div className="grid gap-4 md:grid-cols-2">
            {(
              [
                ["Our mission", "To revolutionize industries by integrating Agentic AI, generative AI, and intelligent automation into every layer of enterprise operations. We aim to empower organizations to:", mission],
                ["Our vision", "To become the global leader in Agentic AI innovation, enabling businesses to operate as intelligent, adaptive ecosystems in the Industry 4.0 and Industry 5.0 era. We envision a world where:", vision],
              ] as [string, string, string[]][]
            ).map(([title, text, list], i) => (
              <div key={title} className="rounded-3xl bg-gray-50 p-8 ring-1 ring-gray-200 md:p-10" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                <h3 className="font-serif text-3xl text-gray-900">{title}</h3>
                <p className="mt-3 text-gray-600">{text}</p>
                <ul className="mt-6 space-y-3">
                  {list.map((x) => (
                    <li key={x} className="flex gap-3 text-gray-800">
                      <Check className="text-emerald-600" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Hall of excellence" lead="Innovation, recognition" muted="and industry leadership." />
          <div className="grid gap-8 md:grid-cols-3">
            {honours.map((h, i) => (
              <figure key={h.title} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-200">
                  <Image src={h.image} alt={h.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-5">
                  <p className="text-lg text-gray-900">{h.title}</p>
                  <p className="mt-1 text-gray-600">{h.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Our people"
            lead="Our AI experts"
            muted="& engineers."
            text="A diverse team of AI specialists, engineers, and consultants with expertise in Agentic AI, generative AI, and intelligent automation."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {teams.map(([title, text], i) => (
              <div key={title} className="rounded-3xl bg-gray-100 p-8" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
                <p className="font-serif text-2xl text-gray-900">{title}</p>
                <p className="mt-3 text-gray-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-10 border-t border-gray-200 pt-12 md:grid-cols-2 lg:grid-cols-4">
            {culture.map(([title, text], i) => (
              <div key={title} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <p className="text-gray-900">{title}</p>
                <p className="mt-2 text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Button href="/careers" variant="ghost" className="group">
              Join our team <Arrow />
            </Button>
          </div>
        </div>
      </section>

      <Cta lead="Connect with our" muted="award-winning team." button="Partner with us" />
    </>
  );
}
