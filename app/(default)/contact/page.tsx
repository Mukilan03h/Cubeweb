import { Suspense } from "react";
import PageHero from "@/components/page-hero";
import ContactForm from "@/components/contact-form";
import { contact } from "@/lib/site";

export const metadata = {
  title: "Contact — CubeAI Solutions",
  description:
    "Connect with CubeAI Solutions for AI solutions. KSR Kalvi Nagar, Tiruchengode, Tamil Nadu 637215.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Get in touch."
        accent="Connect for AI solutions."
        text="Ready to transform your business with AI? Contact our team and explore how we can help you achieve your goals with cutting-edge solutions."
        image="/img/contact-office.webp"
      />

      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative z-10 -mt-12 grid gap-6 pb-16 md:-mt-16 md:pb-24 lg:grid-cols-12">
            {/* Form */}
            <div className="rounded-2xl bg-white p-6 shadow-xl shadow-black/[0.05] ring-1 ring-gray-200/60 md:p-8 lg:col-span-7">
              <h2 className="text-2xl font-bold">Connect with us</h2>
              <p className="mt-1 text-sm text-gray-600">
                Tell us a little about you and we’ll get back to you within one business day.
              </p>
              <Suspense>
                <ContactForm />
              </Suspense>
            </div>

            {/* Details */}
            <aside className="space-y-6 lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl bg-gray-900 p-6 text-gray-300 shadow-xl md:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-600 opacity-40 blur-[90px]" aria-hidden="true" />
                <h2 className="relative text-xl font-bold text-white">Contact information</h2>
                <dl className="relative mt-6 space-y-5 text-sm">
                  <div>
                    <dt className="text-gray-400">Email</dt>
                    <dd>
                      <a className="text-base font-medium text-white hover:text-blue-300" href={`mailto:${contact.email}`}>
                        {contact.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-gray-400">Phone</dt>
                    <dd>
                      <a className="text-base font-medium text-white hover:text-blue-300" href={contact.phoneHref}>
                        {contact.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-gray-400">Office</dt>
                    <dd className="text-base text-white">
                      CubeAISolutions Tech Pvt Ltd
                      <br />
                      {contact.address.join(", ")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-gray-400">Business hours</dt>
                    <dd className="text-base text-white">
                      {contact.hours.map((h) => (
                        <span key={h} className="block">
                          {h}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
                <div className="relative mt-6 flex gap-3 border-t border-white/10 pt-5 text-sm">
                  {contact.social.map(([label, href]) => (
                    <a key={label} href={href} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-3 py-1 text-gray-200 hover:border-blue-400 hover:text-white">
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Map */}
      <section id="map" className="scroll-mt-24 pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-sm font-semibold tracking-wide text-blue-600">Find us at KSR</p>
              <h2 className="text-3xl font-bold">Visit our office</h2>
            </div>
            <a href={contact.mapLink} target="_blank" rel="noreferrer" className="btn-sm bg-white text-gray-800 shadow-sm ring-1 ring-gray-200 hover:bg-gray-50">
              Open in Google Maps <span className="ml-1 text-blue-500">-&gt;</span>
            </a>
          </div>
          <div className="relative overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200">
            <iframe
              src={contact.mapEmbed}
              title="Map: CubeAISolutions Tech Pvt Ltd, KSR Kalvi Nagar, Tiruchengode"
              className="block h-[420px] w-full border-0 md:h-[480px]"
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
