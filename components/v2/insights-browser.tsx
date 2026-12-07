"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ArticleCard from "./article-card";

type Summary = { slug: string; title: string; category: string; excerpt: string; image: string; readMinutes: number; author: string; role: string };

export default function InsightsBrowser({ articles }: { articles: Summary[] }) {
  const [active, setActive] = useState("All");
  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const [featured, ...rest] = articles;
  const list = active === "All" ? rest : articles.filter((a) => a.category === active);

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {active === "All" && (
          <Link href={`/v2/insights/${featured.slug}`} className="group mb-16 grid gap-6 rounded-[32px] bg-gray-100 p-2 lg:grid-cols-2" data-reveal>
            <div className="relative min-h-[300px] overflow-hidden rounded-[26px] bg-gray-200">
              <Image src={featured.image} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.02]" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-10">
              <p className="text-sm text-gray-500">Featured · {featured.category}</p>
              <h2 className="mt-3 text-4xl leading-tight text-gray-900">{featured.title}</h2>
              <p className="mt-4 line-clamp-4 text-gray-600">{featured.excerpt}</p>
              <p className="mt-6 text-sm text-gray-500">
                {featured.author} · {featured.role} · {featured.readMinutes} min read
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-gray-900">
                Read article <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
              </span>
            </div>
          </Link>
        )}

        <div role="tablist" aria-label="Filter by category" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={active === c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                active === c ? "bg-gray-900 text-white" : "text-gray-700 ring-1 ring-gray-300 hover:bg-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a, i) => (
            <ArticleCard key={a.slug} a={a} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
