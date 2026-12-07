import { Suspense } from "react";
import PageHero from "@/components/v2/page-hero";
import ContactForm from "@/components/v2/contact-form";
import { Button } from "@/components/v2/ui";
import { contact } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: "Connect with CubeAI Solutions for AI solutions. KSR Kalvi Nagar, Tiruchengode, Tamil Nadu 637215.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        lead="Get in touch."
        muted="Connect for AI solutions."
        text="Ready to transform your business with AI? Contact our team and explore how we can help you achieve your goals with cutting-edge solutions."
        image="/img/contact-office.webp"
        imageAlt="CubeAI Solutions office"
        actions={
          <>
            <Button href="#form">Write to us</Button>
            <Button href={contact.phoneHref} variant="ghost">
              {contact.phone}
            </Button>
          </>
        }
      />

      <section id="form" className="scroll-mt-24 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-12">
          <div className="rounded-[32px] bg-gray-100 p-6 md:p-10 lg:col-span-7" data-reveal>
            <h2 className="text-4xl text-gray-900">Connect with us</h2>
            <p className="mt-2 text-gray-600">Tell us a little about you and what you’d like to build.</p>
            <Suspense>
              <ContactForm />
            </Suspense>
          </div>

          <aside className="lg:col-span-5" data-reveal style={{ ["--d" as string]: "120ms" }}>
            <div className="rounded-[32px] bg-gray-900 p-8 text-gray-300 md:p-10">
              <h2 className="text-3xl text-white">Contact information</h2>
              <dl className="mt-8 space-y-6">
                <div>
                  <dt className="text-sm text-gray-500">Email</dt>
                  <dd>
                    <a className="text-lg text-white hover:underline" href={`mailto:${contact.email}`}>
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Phone</dt>
                  <dd>
                    <a className="text-lg text-white hover:underline" href={contact.phoneHref}>
                      {contact.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Office</dt>
                  <dd className="text-lg text-white">
                    CubeAISolutions Tech Pvt Ltd
                    <br />
                    {contact.address.join(", ")}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-gray-500">Business hours</dt>
                  <dd className="text-lg text-white">
                    {contact.hours.map((h) => (
                      <span key={h} className="block">
                        {h}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex gap-2 border-t border-white/10 pt-6">
                {contact.social.map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full px-4 py-1.5 text-sm text-gray-200 ring-1 ring-white/20 hover:bg-white/10">
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="map" className="scroll-mt-24 pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end" data-reveal>
            <div>
              <p className="text-sm text-gray-500">Find us at KSR</p>
              <h2 className="mt-2 text-4xl text-gray-900">Visit our office</h2>
            </div>
            <Button href={contact.mapLink} variant="ghost">
              Open in Google Maps ↗
            </Button>
          </div>
          <div className="overflow-hidden rounded-[32px] bg-gray-100 p-2" data-reveal>
            <iframe
              src={contact.mapEmbed}
              title="Map: CubeAISolutions Tech Pvt Ltd, KSR Kalvi Nagar, Tiruchengode"
              className="block h-[420px] w-full rounded-[26px] border-0 grayscale-[35%] md:h-[480px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </>
  );
}
