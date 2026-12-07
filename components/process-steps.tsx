import Link from "next/link";
import { process } from "@/lib/site";

export default function ProcessSteps() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <p className="mb-3 text-sm font-semibold tracking-wide text-blue-600">Process</p>
            <h2 className="text-3xl font-bold md:text-4xl">Our AI solution development process</h2>
            <p className="mt-4 text-lg text-gray-700">
              How we deliver exceptional AI solutions with proven methodologies.
            </p>
          </div>
          <ol className="relative grid gap-8 md:grid-cols-4">
            {/* Glowing connector */}
            <div
              className="absolute left-[12.5%] right-[12.5%] top-6 hidden h-px bg-linear-to-r from-blue-500/0 via-blue-500 to-blue-500/0 md:block"
              aria-hidden="true"
            />
            {process.map((step, i) => (
              <li key={step.title} className="relative text-center" data-aos="zoom-y-out" data-aos-delay={i * 120}>
                <span className="relative mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-linear-to-t from-blue-600 to-blue-500 text-sm font-bold text-white shadow-lg shadow-blue-500/40 ring-4 ring-gray-50">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-gray-900">{step.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{step.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="btn bg-linear-to-t from-blue-600 to-blue-500 text-white shadow-sm hover:from-blue-700"
            >
              Discuss your project
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
