import Link from "next/link";
import PageHero from "@/components/page-hero";
import Cta from "@/components/cta";
import { JobsList } from "@/components/opportunity-blocks";
import { jobs } from "@/lib/site";

export const metadata = {
  title: "Careers — CubeAI Solutions",
  description:
    "Build your AI career at CubeAI Solutions. Open roles in AI research, engineering, data, DevOps, marketing, sales and HR.",
};

const perks = [
  ["Cutting-edge AI projects", "Work on Agentic AI, LLMs, vision and IoT systems that transform industries."],
  ["Learn from experts", "Collaborate with AI researchers, engineers and consultants with proven track records."],
  ["People first", "We take care of our team, and our team takes care of our customers."],
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Join our team"
        title="Innovate the future with"
        accent="CubeAI Solutions"
        text="Join CubeAI Solutions and work on cutting-edge AI projects that transform industries. Explore opportunities in artificial intelligence, machine learning, and software development."
        image="/img/about-team.webp"
      >
        <a href="#openings" className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700">
          See {jobs.length} open roles
        </a>
      </PageHero>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
          <div className="grid gap-6 md:grid-cols-3">
            {perks.map(([t, d], i) => (
              <div key={t} data-aos="zoom-y-out" data-aos-delay={i * 100}>
                <span className="block h-1 w-10 rounded-full bg-linear-to-r from-blue-600 to-sky-400" />
                <h2 className="mt-4 text-lg font-bold">{t}</h2>
                <p className="mt-2 text-gray-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="openings" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24">
          <div className="pb-10">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Current openings</p>
            <h2 className="text-3xl font-bold md:text-4xl">AI and technology job openings</h2>
            <p className="mt-4 max-w-2xl text-lg text-gray-700">
              Discover opportunities to grow your career with us. Find the role that matches your
              skills and passion.
            </p>
          </div>
          <JobsList />
          <p className="mt-6 text-sm text-gray-600">
            Still studying?{" "}
            <Link href="/internships" className="font-medium text-blue-600 hover:text-blue-700">
              Explore our internship programs -&gt;
            </Link>
          </p>
        </div>
      </section>

      <Cta title="Don’t see your role? Tell us about yourself." button="Get in touch" />
    </>
  );
}
