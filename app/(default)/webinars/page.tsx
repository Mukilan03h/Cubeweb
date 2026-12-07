import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Parallax from "@/components/parallax";
import Cta from "@/components/cta";
import { RecordedWebinars, WebinarCards } from "@/components/opportunity-blocks";

export const metadata = {
  title: "Webinars — CubeAI Solutions",
  description:
    "CubeAI webinar series: live discussions on cutting-edge technologies, industry case studies, and hands-on developer workshops.",
};

export default function WebinarsPage() {
  return (
    <>
      <PageHero
        eyebrow="Expert sessions"
        title="CubeAI"
        accent="webinar series"
        text="Join our experts for live discussions on cutting-edge technologies, industry case studies, and hands-on developer workshops."
        image="/img/opp-webinar.webp"
      />

      <section className="relative overflow-hidden bg-gray-900">
        <Parallax speed={0.3} className="absolute -inset-y-[25%] inset-x-0" aria-hidden="true">
          <Image src="/img/opp-webinar.webp" alt="" fill sizes="100vw" className="object-cover opacity-10" />
        </Parallax>
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-400">Live sessions</p>
          <h2 className="mb-10 text-3xl font-bold text-white md:text-4xl">Scheduled sessions</h2>
          <WebinarCards detailed />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
          <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Recorded highlights</p>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Catch up on past sessions</h2>
          <RecordedWebinars />

          <div className="mt-16 rounded-2xl bg-white p-8 text-center shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60">
            <h2 className="text-2xl font-bold">Want to see a specific topic?</h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              We are constantly building our webinar schedule around what people want to learn about
              AI. Let us know your suggestion.
            </p>
            <Link
              href="/contact?topic=Webinar%20topic%20suggestion"
              className="btn mt-6 bg-linear-to-t from-blue-600 to-blue-500 text-white hover:from-blue-700"
            >
              Suggest a topic
            </Link>
          </div>
        </div>
      </section>

      <Cta title="Bring CubeAI experts to your team" button="Get in touch" />
    </>
  );
}
