import { technologies } from "@/lib/site";
import Parallax from "@/components/parallax";

const reasons = [
  ["Industry-focused AI expertise", "Deep domain knowledge across multiple industries with proven AI implementation experience."],
  ["Scalable & secure architectures", "Enterprise-grade AI solutions built with security and scalability at the core."],
  ["Customized solutions", "Tailored AI solutions designed specifically for your unique business challenges."],
  ["Expert team", "Experienced AI engineers, data scientists, and consultants with proven track records."],
  ["Innovation & quality", "Committed to delivering cutting-edge AI solutions with uncompromising quality standards."],
];

const stats = [
  ["500+", "AI models deployed"],
  ["98%", "Client satisfaction"],
  ["50+", "Enterprise clients"],
  ["15+", "Industries served"],
];

export default function WhyChoose() {
  return (
    <section className="relative overflow-hidden bg-gray-900 text-gray-200">
      <Parallax speed={0.25} className="pointer-events-none absolute left-1/2 top-0 -z-0 -ml-[600px]" aria-hidden="true">
        <div className="h-[28rem] w-[28rem] rounded-full bg-blue-600 opacity-30 blur-[160px]" />
      </Parallax>
      <Parallax speed={-0.2} className="pointer-events-none absolute bottom-0 left-1/2 ml-[200px]" aria-hidden="true">
        <div className="h-80 w-80 rounded-full bg-sky-500 opacity-20 blur-[140px]" />
      </Parallax>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5" data-aos="zoom-y-out">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-400">Why CubeAI</p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Why choose CubeAI Solutions for AI transformation?
            </h2>
            <p className="mt-4 text-lg text-gray-400">Partner with industry leaders in AI transformation.</p>
            <dl className="mt-10 grid grid-cols-2 gap-6">
              {stats.map(([n, label]) => (
                <div key={label}>
                  <dd className="text-4xl font-bold text-white [text-shadow:0_0_24px_rgba(59,130,246,.6)]">{n}</dd>
                  <dt className="mt-1 text-sm text-gray-400">{label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <ul className="space-y-px overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 md:col-span-7">
            {reasons.map(([title, text], i) => (
              <li key={title} className="flex gap-4 bg-gray-900/60 p-5 backdrop-blur-sm" data-aos="zoom-y-out" data-aos-delay={i * 80}>
                <span className="mt-0.5 text-sm font-semibold text-blue-400">0{i + 1}</span>
                <div>
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Technology marquee */}
        <div className="border-t border-white/10 pb-16 pt-10 md:pb-20">
          <p className="mb-6 text-center text-sm font-medium text-gray-400">
            Technologies we use every day
          </p>
          <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
            {[0, 1].map((k) => (
              <ul
                key={k}
                aria-hidden={k === 1}
                className="flex shrink-0 animate-[infinite-scroll_50s_linear_infinite] items-center"
              >
                {technologies.map((t) => (
                  <li
                    key={t}
                    className="mx-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-gray-300"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
