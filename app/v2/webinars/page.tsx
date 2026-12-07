import PageHero from "@/components/v2/page-hero";
import Cta from "@/components/v2/cta";
import { RecordedWebinars, WebinarCards } from "@/components/v2/opportunity-blocks";
import { Button, SectionHead } from "@/components/v2/ui";

export const metadata = {
  title: "Webinars",
  description: "CubeAI webinar series: live discussions on cutting-edge technologies, industry case studies, and hands-on developer workshops.",
};

export default function WebinarsPage() {
  return (
    <>
      <PageHero
        eyebrow="Expert sessions"
        lead="CubeAI"
        muted="webinar series."
        text="Join our experts for live discussions on cutting-edge technologies, industry case studies, and hands-on developer workshops."
        image="/img/opp-webinar.webp"
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Live sessions" lead="Scheduled" muted="sessions." />
          <WebinarCards detailed />
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHead eyebrow="Recorded highlights" lead="Catch up on" muted="past sessions." />
          <RecordedWebinars />

          <div className="mt-16 rounded-[32px] bg-gray-100 p-10 text-center" data-reveal>
            <h2 className="text-4xl text-gray-900">Want to see a specific topic?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              We are constantly building our webinar schedule around what people want to learn about AI. Let us know your
              suggestion.
            </p>
            <Button href="/contact?topic=Webinar%20topic%20suggestion" className="mt-8">
              Suggest a topic
            </Button>
          </div>
        </div>
      </section>

      <Cta lead="Bring CubeAI experts" muted="to your team." button="Get in touch" />
    </>
  );
}
