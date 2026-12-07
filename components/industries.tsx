import { industries } from "@/lib/site";
import Parallax from "@/components/parallax";
import Link from "next/link";

const stats = [
  ["70+", "Projects", "Delivered across manufacturing, finance, healthcare, and logistics."],
  ["40+", "Happy clients", "Partners who rely on CubeAI for AI transformation."],
  ["50+", "Collaborations", "Cross-industry programs blending AI, cloud, and automation."],
  ["150+", "AI product solutions", "Purpose-built tools streamlining CRM, ERP, and HRM workflows."],
];

export default function Industries() {
  return (
    <section id="industries" className="relative scroll-mt-24">
      <Parallax speed={-0.2} className="pointer-events-none absolute left-1/2 top-10 -z-10 -ml-[520px]" aria-hidden="true">
        <div className="h-72 w-72 rounded-full bg-blue-500 opacity-25 blur-[140px]" />
      </Parallax>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Projects</p>
            <h2 className="text-3xl font-bold md:text-4xl">
              AI real-world applications across industries
            </h2>
            <p className="mt-4 text-lg text-gray-700">
              70+ successful AI engagements across manufacturing, finance, healthcare, and
              logistics. Our teams combine AI, IoT, cloud, and automation to deliver measurable
              ROI for every partner.
            </p>
          </div>

          <dl className="grid gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map(([n, label, text], i) => (
              <div
                key={label}
                className="rounded-2xl bg-white p-6 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60"
                data-aos="zoom-y-out"
                data-aos-delay={i * 80}
              >
                <dd className="bg-linear-to-r from-blue-600 to-sky-400 bg-clip-text text-4xl font-bold text-transparent">
                  {n}
                </dd>
                <dt className="mt-1 font-semibold text-gray-900">{label}</dt>
                <p className="mt-1 text-sm text-gray-600">{text}</p>
              </div>
            ))}
          </dl>

          <div className="grid gap-px overflow-hidden rounded-2xl bg-gray-200/70 ring-1 ring-gray-200/70 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind, i) => (
              <Link key={ind.name} href={`/industries/${ind.slug}`} className="group relative bg-white p-6 transition hover:bg-blue-50/50">
                <span className="text-xs font-semibold text-blue-500">0{i + 1}</span>
                <h3 className="mt-1 font-bold text-gray-900">{ind.name}</h3>
                <p className="mt-2 text-sm text-gray-600">{ind.text}</p>
                <span className="mt-3 inline-block text-sm font-medium text-blue-600">
                  Explore {ind.name} <span className="inline-block transition-transform group-hover:translate-x-1">-&gt;</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
