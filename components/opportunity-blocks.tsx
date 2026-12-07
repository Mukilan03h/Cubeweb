import Link from "next/link";
import { internships, jobs, recordedWebinars, webinars } from "@/lib/site";

export function applyHref(subject: string) {
  return `/contact?topic=${encodeURIComponent(subject)}`;
}

export function InternshipGrid({ limit }: { limit?: number }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {internships.slice(0, limit).map((it, i) => (
        <article
          key={it.title}
          className="relative flex flex-col overflow-hidden rounded-2xl bg-white p-6 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
          data-aos="zoom-y-out"
          data-aos-delay={(i % 3) * 100}
        >
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-blue-600 to-sky-400" aria-hidden="true" />
          <p className="text-xs font-medium text-gray-500">3–6 months · Hybrid · Certificate provided</p>
          <h3 className="mt-2 text-lg font-bold text-gray-900">{it.title}</h3>
          <p className="mt-2 text-sm text-gray-600">{it.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Skills">
            {it.skills.map((s) => (
              <li key={s} className="rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                {s}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex items-end justify-between pt-6">
            <p>
              <span className="block text-xs text-gray-500">Enrollment fee</span>
              <span className="text-xl font-bold text-gray-900">{it.fee}</span>
            </p>
            <Link href={applyHref(`Internship: ${it.title}`)} className="btn-sm bg-gray-900 text-white hover:bg-gray-800">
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
    <ul className="divide-y divide-gray-200 overflow-hidden rounded-2xl bg-white ring-1 ring-gray-200">
      {jobs.slice(0, limit).map((j) => (
        <li key={j.title} className="group grid items-center gap-3 px-5 py-5 transition hover:bg-blue-50/50 md:grid-cols-12">
          <h3 className="font-semibold text-gray-900 md:col-span-4">{j.title}</h3>
          <p className="text-sm text-gray-600 md:col-span-3">{j.location}</p>
          <p className="text-sm text-gray-600 md:col-span-3">
            {j.type}
            {j.experience && <span className="text-gray-400"> · {j.experience}</span>}
            <span className="block text-xs text-gray-500">{j.pay}</span>
          </p>
          <div className="md:col-span-2 md:text-right">
            <Link
              href={applyHref(`Job application: ${j.title}`)}
              className="btn-sm bg-white text-blue-600 ring-1 ring-blue-200 group-hover:bg-blue-600 group-hover:text-white"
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
    <div className="grid gap-6 md:grid-cols-2">
      {webinars.map((w, i) => (
        <article key={w.title} className="flex flex-col rounded-2xl bg-white/5 p-6 ring-1 ring-white/10 backdrop-blur-sm" data-aos="zoom-y-out" data-aos-delay={i * 100}>
          <p className="text-sm text-blue-300">
            {w.date}
            {detailed && <span className="text-gray-400"> · {w.time}</span>}
          </p>
          <h3 className="mt-1 text-xl font-bold text-white">{w.title}</h3>
          <p className="mt-2 text-sm text-gray-400">with {w.speaker}</p>
          {detailed && <p className="mt-3 text-gray-300">{w.text}</p>}
          <ul className="mt-4 flex flex-wrap gap-2">
            {w.topics.map((t) => (
              <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-xs font-medium text-gray-300">
                {t}
              </li>
            ))}
          </ul>
          {detailed && (
            <div className="mt-6">
              <Link href={applyHref(`Webinar registration: ${w.title}`)} className="btn-sm bg-linear-to-t from-blue-600 to-blue-500 text-white hover:from-blue-700">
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
    <div className="grid gap-6 md:grid-cols-2">
      {recordedWebinars.map((w) => (
        <article key={w.title} className="rounded-2xl bg-white p-6 shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60">
          <p className="text-xs font-medium text-gray-500">
            {w.date} · {w.views}
          </p>
          <h3 className="mt-1 text-lg font-bold text-gray-900">{w.title}</h3>
          <p className="mt-1 text-sm text-blue-600">Speaker: {w.speaker}</p>
          <p className="mt-2 text-sm text-gray-600">{w.text}</p>
        </article>
      ))}
    </div>
  );
}
