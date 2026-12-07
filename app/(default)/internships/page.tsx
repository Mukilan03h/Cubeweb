import PageHero from "@/components/page-hero";
import Cta from "@/components/cta";
import { InternshipGrid } from "@/components/opportunity-blocks";

export const metadata = {
  title: "Internships — CubeAI Solutions",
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
        title="Level up with"
        accent="real project skills"
        text="Participate in our hybrid internship programs. Build complex enterprise solutions with mentorship from AI experts and earn recognized industry certifications."
        image="/img/about-campus.webp"
      >
        <ul className="mx-auto grid max-w-2xl gap-3 text-left sm:grid-cols-3">
          {highlights.map(([t, d]) => (
            <li key={t} className="rounded-xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur-sm">
              <p className="text-sm font-semibold text-white">{t}</p>
              <p className="mt-1 text-xs text-gray-400">{d}</p>
            </li>
          ))}
        </ul>
      </PageHero>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">Build your industry portfolio</h2>
            <p className="mt-4 text-lg text-gray-700">
              Master the skills that matter. Our internships are designed to turn talented students
              into high-impact tech professionals.
            </p>
          </div>
          <InternshipGrid />
        </div>
      </section>

      <Cta title="Questions about the program?" button="Contact support" />
    </>
  );
}
