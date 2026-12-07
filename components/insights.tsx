import Image, { type StaticImageData } from "next/image";
import BlogVision from "@/public/img/blog-vision.webp";
import BlogAgentic from "@/public/img/blog-agentic.webp";
import BlogLlm from "@/public/img/blog-llm.webp";

const SITE = "https://www.cubeaisolutions.com";

const posts: { tag: string; title: string; excerpt: string; meta: string; image: StaticImageData; href: string }[] = [
  {
    tag: "AI Ethics",
    title: "VisionAI: Enterprise AI Solutions for Business Productivity",
    excerpt: "A cognitive infrastructure capable of ethical self-evolution, autonomous goal-setting and real-time cross-domain adaptation.",
    meta: "Sowntharya · Aug 11, 2025 · 8 min read",
    image: BlogVision,
    href: `${SITE}/article/VissionAi`,
  },
  {
    tag: "Technology Trends",
    title: "The Rise of Agentic AI in 2026",
    excerpt: "How agentic AI is transforming business operations with autonomous decision-making and intelligent automation.",
    meta: "Tech Team · Dec 15, 2025 · 6 min read",
    image: BlogAgentic,
    href: `${SITE}/insights`,
  },
  {
    tag: "Business Strategy",
    title: "Large Language Models: Practical Applications",
    excerpt: "Real-world applications of LLMs in enterprise environments and how they drive business productivity.",
    meta: "AI Research · Dec 10, 2025 · 7 min read",
    image: BlogLlm,
    href: `${SITE}/article/building-ethical-ai-framework`,
  },
];

export default function Insights() {
  return (
    <section id="insights" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="pb-12 md:pb-20">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Latest insights</h2>
            <p className="mt-4 text-lg text-gray-700">
              Trends, research and lessons from building AI in production.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {posts.map((p, i) => (
              <a
                key={p.title}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/[0.03] transition hover:-translate-y-1"
                data-aos="zoom-y-out"
                data-aos-delay={i * 100}
              >
                <Image src={p.image} alt="" className="aspect-[16/10] w-full object-cover" />
                <div className="p-5">
                  <p className="text-sm font-medium text-blue-600">{p.tag}</p>
                  <h3 className="mt-1 font-bold text-gray-900">{p.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-600">{p.excerpt}</p>
                  <p className="mt-4 text-xs text-gray-500">{p.meta}</p>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a className="btn bg-white text-gray-800 shadow-sm hover:bg-gray-50" href={`${SITE}/insights`} target="_blank" rel="noreferrer">
              View all articles
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
