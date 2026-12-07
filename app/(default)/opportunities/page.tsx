import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import Cta from "@/components/cta";
import { InternshipGrid, JobsList, WebinarCards } from "@/components/opportunity-blocks";
import { internships, jobs } from "@/lib/site";

export const metadata = {
  title: "Opportunities — CubeAI Solutions",
  description:
    "Internships, careers, expert webinars and community events at CubeAI Solutions.",
};

function SectionHead({ eyebrow, title, text, dark = false, action }: { eyebrow: string; title: string; text: string; dark?: boolean; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-4 pb-10 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className={`mb-3 text-sm font-semibold tracking-wide ${dark ? "text-blue-400" : "text-blue-600"}`}>{eyebrow}</p>
        <h2 className={`text-3xl font-bold md:text-4xl ${dark ? "text-white" : ""}`}>{title}</h2>
        <p className={`mt-4 text-lg ${dark ? "text-gray-400" : "text-gray-700"}`}>{text}</p>
      </div>
      {action}
    </div>
  );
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
            Careers
          </a>
          <a href="#webinars" className="btn bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
            Webinars
          </a>
        </div>
      </PageHero>

      <section id="internships" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <SectionHead
            eyebrow="Internship programs"
            title="Launch your career in cutting-edge tech"
            text="Hands-on experience with real projects, mentorship from AI experts, and an industry certificate."
            action={
              <Link href="/internships" className="btn-sm shrink-0 bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">
                All {internships.length} internships <span className="ml-1 text-blue-500">-&gt;</span>
              </Link>
            }
          />
          <InternshipGrid limit={3} />
        </div>
      </section>

      <section id="openings" className="scroll-mt-24 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <SectionHead
            eyebrow="Current openings"
            title="Build your AI career at CubeAI"
            text="Work on cutting-edge AI projects that transform industries."
            action={
              <Link href="/careers" className="btn-sm shrink-0 bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">
                All {jobs.length} open roles <span className="ml-1 text-blue-500">-&gt;</span>
              </Link>
            }
          />
          <JobsList limit={5} />
        </div>
      </section>

      <section id="webinars" className="relative scroll-mt-24 overflow-hidden bg-gray-900">
        <Parallax speed={0.3} className="absolute -inset-y-[25%] inset-x-0" aria-hidden="true">
          <Image src="/img/opp-webinar.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        </Parallax>
        <div className="absolute inset-0 bg-linear-to-b from-gray-900 via-gray-900/80 to-gray-900" aria-hidden="true" />
        <Parallax speed={-0.2} className="pointer-events-none absolute right-0 top-10" aria-hidden="true">
          <div className="h-80 w-80 rounded-full bg-blue-600 opacity-30 blur-[140px]" />
        </Parallax>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <SectionHead
            dark
            eyebrow="Expert webinars"
            title="Level up with our experts"
            text="Our experts dive deep into the latest trends in AI, enterprise software, and future tech through scheduled online sessions."
            action={
              <Link href="/webinars" className="btn-sm shrink-0 bg-white/10 text-white ring-1 ring-white/20 hover:bg-white/15">
                View full schedule <span className="ml-1 text-blue-300">-&gt;</span>
              </Link>
            }
          />
          <WebinarCards />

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
      </section>

      <Cta title="Ready to start your journey?" button="Get in touch" />
    </>
  );
}
