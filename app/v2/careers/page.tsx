import Link from "next/link";
import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { JobsList } from "@/components/v2/opportunity-blocks";
import { Button, SectionHead } from "@/components/v2/ui";
import { jobs } from "@/lib/site";

export const metadata = {
  title: "Careers",
  description: "Build your AI career at CubeAI Solutions. Open roles in AI research, engineering, data, DevOps, marketing, sales and HR.",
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
        lead="Innovate the future"
        muted="with CubeAI Solutions."
        text="Join CubeAI Solutions and work on cutting-edge AI projects that transform industries. Explore opportunities in artificial intelligence, machine learning, and software development."
        image="/img/about-team.webp"
        imageAlt="CubeAI Solutions team"
        actions={<Button href="#openings">See {jobs.length} open roles</Button>}
      />

      <section className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-3">
          {perks.map(([t, d], i) => (
            <div key={t} className="rounded-3xl bg-gray-100 p-8" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
              <p className="font-serif text-2xl text-gray-900">{t}</p>
              <p className="mt-2 text-gray-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="openings" className="scroll-mt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Current openings"
            lead="AI and technology"
            muted="job openings."
            text="Discover opportunities to grow your career with us. Find the role that matches your skills and passion."
          />
          <JobsList />
          <p className="mt-8 text-gray-600">
            Still studying?{" "}
            <Link href="/v2/internships" className="text-gray-900 underline underline-offset-4">
              Explore our internship programs →
            </Link>
          </p>
        </div>
      </section>

      <Cta lead="Don’t see your role?" muted="Tell us about yourself." button="Get in touch" />
    </>
  );
}
