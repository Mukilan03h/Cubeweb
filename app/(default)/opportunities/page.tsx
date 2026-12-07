import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import Cta from "@/components/cta";
import { internships, jobs, webinars } from "@/lib/site";

export const metadata = {
  title: "Opportunities & Careers — CubeAI Solutions",
  description:
    "Internships, open roles, expert webinars and community events at CubeAI Solutions.",
};

function apply(subject: string) {
  return `/contact?topic=${encodeURIComponent(subject)}`;
}

export default function OpportunitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Join our ecosystem"
        title="Growth"
        accent="opportunities"
        text="Unlock your potential with CubeAI Solutions. Whether you’re a student looking for internships or a professional seeking knowledge through webinars, we have something for you."
        image="/img/opp-webinar.webp"
      >
        <div className="flex flex-wrap justify-center gap-3">
          <a href="#internships" className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700">
            Internships
          </a>
          <a href="#openings" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
            Open roles
          </a>
        </div>
      </PageHero>

      {/* Internships */}
      <section id="internships" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-16 md:py-24">
            <div className="mx-auto max-w-3xl pb-12 text-center">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Internship programs</p>
              <h2 className="text-3xl font-bold md:text-4xl">Launch your career in cutting-edge tech</h2>
              <p className="mt-4 text-lg text-gray-700">Hands-on experience, 3–6 months, hybrid.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {internships.map((it, i) => (
                <article
                  key={it.title}
                  className="relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
                  data-aos="zoom-y-out"
                  data-aos-delay={i * 100}
                >
                  <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-blue-600 to-sky-400" aria-hidden="true" />
                  <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                    <span>3–6 months</span>
                    <span aria-hidden="true">·</span>
                    <span>Hybrid</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-gray-900">{it.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{it.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
                    {it.skills.map((s) => (
                      <li key={s} className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-end justify-between pt-6">
                    <p>
                      <span className="block text-xs text-gray-500">Program fee</span>
                      <span className="text-xl font-bold text-gray-900">₹ 1,000</span>
                    </p>
                    <Link href={apply(it.title)} className="btn-sm bg-gray-900 text-white hover:bg-gray-800">
                      Register now
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section id="openings" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-16 md:py-24">
            <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Current openings</p>
                <h2 className="text-3xl font-bold md:text-4xl">Build your AI career at CubeAI</h2>
                <p className="mt-4 text-lg text-gray-700">
                  Work on cutting-edge AI projects that transform industries. Find the role that
                  matches your skills and passion.
                </p>
              </div>
              <p className="text-sm text-gray-500">{jobs.length} open roles</p>
            </div>
            <ul className="divide-y divide-gray-200 overflow-hidden rounded-2xl ring-1 ring-gray-200">
              {jobs.map((j) => (
                <li key={j.title} className="group grid items-center gap-3 bg-white px-5 py-5 transition hover:bg-blue-50/50 md:grid-cols-12">
                  <h3 className="font-semibold text-gray-900 md:col-span-4">{j.title}</h3>
                  <p className="text-sm text-gray-600 md:col-span-3">{j.location}</p>
                  <p className="text-sm text-gray-600 md:col-span-3">
                    {j.type}
                    {j.experience && <span className="text-gray-400"> · {j.experience}</span>}
                    <span className="block text-xs text-gray-500">{j.pay}</span>
                  </p>
                  <div className="md:col-span-2 md:text-right">
                    <Link href={apply(`Job application: ${j.title}`)} className="btn-sm bg-white text-blue-600 ring-1 ring-blue-200 group-hover:bg-blue-600 group-hover:text-white">
                      Apply now
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Webinars */}
      <section className="relative overflow-hidden bg-gray-900">
        <Parallax speed={0.3} className="absolute -inset-y-[25%] inset-x-0" aria-hidden="true">
          <Image src="/img/opp-webinar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        </Parallax>
        <div className="absolute inset-0 bg-linear-to-b from-gray-900 via-gray-900/80 to-gray-900" aria-hidden="true" />
        <Parallax speed={-0.2} className="pointer-events-none absolute right-0 top-10" aria-hidden="true">
          <div className="h-80 w-80 rounded-full bg-blue-600 opacity-30 blur-[140px]" />
        </Parallax>
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="py-16 md:py-24">
            <div className="max-w-2xl pb-10">
              <p className="mb-3 text-sm font-semibold tracking-wide text-blue-400">Expert webinars</p>
              <h2 className="text-3xl font-bold text-white md:text-4xl">Level up with our experts</h2>
              <p className="mt-4 text-lg text-gray-400">
                Our experts dive deep into the latest trends in AI, enterprise software, and
                future tech through scheduled online sessions.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {webinars.map((w, i) => (
                <article key={w.title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm" data-aos="zoom-y-out" data-aos-delay={i * 100}>
                  <p className="text-sm text-blue-300">{w.date}</p>
                  <h3 className="mt-1 text-xl font-bold text-white">{w.title}</h3>
                  <p className="mt-2 text-sm text-gray-400">Speaker: {w.speaker}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {w.topics.map((t) => (
                      <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-gray-300">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {[
                ["Hands-on workshops", "In-person and virtual workshops where you build projects alongside our senior engineers — from coding bootcamps to AI ethics debates."],
                ["Community events", "Hackathons, networking mixers, and tech conferences organized by CubeAI Solutions to foster innovation and collaboration."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-dashed border-white/15 p-6">
                  <p className="text-xs font-semibold tracking-wide text-sky-300">Coming soon</p>
                  <h3 className="mt-1 font-bold text-white">{t}</h3>
                  <p className="mt-2 text-sm text-gray-400">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Cta title="Ready to start your journey?" button="Get in touch" />
    </>
  );
}
