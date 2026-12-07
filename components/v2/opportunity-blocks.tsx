import Link from "next/link";
import { internships, jobs, recordedWebinars, webinars } from "@/lib/site";

export function applyHref(subject: string) {
  return `/v2/contact?topic=${encodeURIComponent(subject)}`;
}

export function InternshipGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {internships.slice(0, limit).map((it, i) => (
        <article key={it.title} className="flex flex-col rounded-3xl bg-gray-100 p-7" data-reveal style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
          <p className="text-xs text-gray-500">3–6 months · Hybrid · Certificate provided</p>
          <h3 className="mt-3 font-serif text-2xl text-gray-900">{it.title}</h3>
          <p className="mt-2 text-sm text-gray-600">{it.text}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
            {it.skills.map((s) => (
              <li key={s} className="rounded-full bg-white px-2.5 py-1 text-xs text-gray-700 ring-1 ring-gray-200">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between pt-8">
            <p>
              <span className="block text-xs text-gray-500">Enrollment fee</span>
              <span className="font-serif text-3xl text-gray-900">{it.fee}</span>
            </p>
            <Link href={applyHref(`Internship: ${it.title}`)} className="rounded-full bg-gray-900 px-5 py-2.5 text-sm text-white transition hover:bg-gray-800">
              Apply now
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function JobsList({ limit }: { limit?: number }) {
  return (
    <ul className="divide-y divide-gray-200 border-y border-gray-200">
      {jobs.slice(0, limit).map((j) => (
        <li key={j.title} className="group grid items-center gap-2 py-6 md:grid-cols-12 md:gap-6">
          <h3 className="font-serif text-2xl text-gray-900 md:col-span-4">{j.title}</h3>
          <p className="text-gray-600 md:col-span-3">{j.location}</p>
          <p className="text-gray-600 md:col-span-3">
            {j.type}
            {j.experience && <span className="text-gray-400"> · {j.experience}</span>}
            <span className="block text-sm text-gray-500">{j.pay}</span>
          </p>
          <div className="md:col-span-2 md:text-right">
            <Link
              href={applyHref(`Job application: ${j.title}`)}
              className="inline-flex rounded-full px-5 py-2.5 text-sm text-gray-900 ring-1 ring-gray-300 transition group-hover:bg-gray-900 group-hover:text-white group-hover:ring-gray-900"
            >
              Apply now
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function WebinarCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {webinars.map((w, i) => (
        <article key={w.title} className="flex flex-col rounded-3xl bg-gray-100 p-8" data-reveal style={{ ["--d" as string]: `${i * 100}ms` }}>
          <p className="text-sm text-gray-500">
            {w.date}
            {detailed && <span> · {w.time}</span>}
          </p>
          <h3 className="mt-2 font-serif text-3xl text-gray-900">{w.title}</h3>
          <p className="mt-2 text-gray-600">with {w.speaker}</p>
          {detailed && <p className="mt-3 text-gray-700">{w.text}</p>}
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {w.topics.map((t) => (
              <li key={t} className="rounded-full bg-white px-3 py-1 text-xs text-gray-700 ring-1 ring-gray-200">
                {t}
              </li>
            ))}
          </ul>
          {detailed && (
            <div className="mt-8">
              <Link href={applyHref(`Webinar registration: ${w.title}`)} className="inline-flex rounded-full bg-gray-900 px-5 py-2.5 text-sm text-white hover:bg-gray-800">
                Register interest
              </Link>
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

export function RecordedWebinars() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {recordedWebinars.map((w) => (
        <article key={w.title} className="rounded-3xl p-8 ring-1 ring-gray-200" data-reveal>
          <p className="text-xs text-gray-500">
            {w.date} · {w.views}
          </p>
          <h3 className="mt-2 font-serif text-2xl text-gray-900">{w.title}</h3>
          <p className="mt-1 text-sm text-gray-700">Speaker: {w.speaker}</p>
          <p className="mt-3 text-gray-600">{w.text}</p>
        </article>
      ))}
    </div>
  );
}
