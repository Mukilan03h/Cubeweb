import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { InternshipGrid, JobsList, WebinarCards } from "@/components/v2/opportunity-blocks";
import { Arrow, Button, SectionHead } from "@/components/v2/ui";
import { internships, jobs } from "@/lib/site";

export const metadata = {
  title: "Opportunities",
  description: "Internships, careers, expert webinars and community events at CubeAI Solutions.",
};

export default function OpportunitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Join our ecosystem"
        lead="Growth"
        muted="opportunities."
        text="Unlock your potential with CubeAI Solutions. Whether you’re a student looking for internships or a professional seeking knowledge through webinars, we have something for you."
        image="/img/opp-webinar.webp"
        actions={
          <>
            <Button href="#internships">Internships</Button>
            <Button href="#openings" variant="ghost">
              Careers
            </Button>
            <Button href="#webinars" variant="ghost">
              Webinars
            </Button>
          </>
        }
      />

      <section id="internships" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Internship programs"
            lead="Launch your career"
            muted="in cutting-edge tech."
            text="Hands-on experience with real projects, mentorship from AI experts, and an industry certificate."
            action={
              <Button href="/internships" variant="ghost" className="group shrink-0">
                All {internships.length} internships <Arrow />
              </Button>
            }
          />
          <InternshipGrid limit={3} />
        </div>
      </section>

      <section id="openings" className="scroll-mt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Current openings"
            lead="Build your AI career"
            muted="at CubeAI."
            text="Work on cutting-edge AI projects that transform industries."
            action={
              <Button href="/careers" variant="ghost" className="group shrink-0">
                All {jobs.length} open roles <Arrow />
              </Button>
            }
          />
          <JobsList limit={5} />
        </div>
      </section>

      <section id="webinars" className="scroll-mt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Expert webinars"
            lead="Level up"
            muted="with our experts."
            text="Our experts dive deep into the latest trends in AI, enterprise software, and future tech through scheduled online sessions."
            action={
              <Button href="/webinars" variant="ghost" className="group shrink-0">
                View full schedule <Arrow />
              </Button>
            }
          />
          <WebinarCards />
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              ["Hands-on workshops", "In-person and virtual workshops where you build projects alongside our senior engineers — from coding bootcamps to AI ethics debates."],
              ["Community events", "Hackathons, networking mixers, and tech conferences organized by CubeAI Solutions to foster innovation and collaboration."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-dashed border-gray-300 p-8" data-reveal>
                <p className="text-xs text-gray-500">Coming soon</p>
                <p className="mt-2 font-serif text-2xl text-gray-900">{t}</p>
                <p className="mt-2 text-gray-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Cta lead="Ready to start" muted="your journey?" button="Get in touch" />
    </>
  );
}
