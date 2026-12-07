import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { InternshipGrid } from "@/components/v2/opportunity-blocks";
import { Glass, SectionHead } from "@/components/v2/ui";

export const metadata = {
  title: "Internships",
  description:
    "Hybrid industry internships in full stack, data analytics, AI agents, Gen-AI, DevOps, AI marketing and IoT, with mentorship and certification.",
};

const highlights = [
  ["Hybrid work mode", "Learn on-site and remotely."],
  ["Industry certification", "Earn a recognized certificate on completion."],
  ["Real-time projects", "Build complex enterprise solutions, not toy demos."],
];

export default function InternshipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Premium industry internship program"
        lead="Level up with"
        muted="real project skills."
        text="Participate in our hybrid internship programs. Build complex enterprise solutions with mentorship from AI experts and earn recognized industry certifications."
        card={
          <Glass className="float-slow w-full max-w-sm">
            <p className="text-xs text-gray-500">Program highlights</p>
            <ul className="mt-3 space-y-2">
              {highlights.map(([t, d]) => (
                <li key={t} className="rounded-xl bg-gray-100 px-4 py-3">
                  <p className="text-sm text-gray-900">{t}</p>
                  <p className="text-xs text-gray-500">{d}</p>
                </li>
              ))}
            </ul>
          </Glass>
        }
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead
            eyebrow="Programs"
            lead="Build your"
            muted="industry portfolio."
            text="Master the skills that matter. Our internships are designed to turn talented students into high-impact tech professionals."
          />
          <InternshipGrid />
        </div>
      </section>

      <Cta lead="Questions about" muted="the program?" button="Contact support" />
    </>
  );
}
