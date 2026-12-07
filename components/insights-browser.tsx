"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ArticleCard, { type ArticleSummary } from "@/components/article-card";

export default function InsightsBrowser({ articles }: { articles: ArticleSummary[] }) {
  const [active, setActive] = useState("All");
  const categories = ["All", ...Array.from(new Set(articles.map((a) => a.category)))];
  const [featured, ...rest] = articles;
  const list = active === "All" ? rest : articles.filter((a) => a.category === active);

  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          {/* Featured */}
          {active === "All" && (
            <Link
              href={`/insights/${featured.slug}`}
              className="group mb-12 grid overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/[0.04] ring-1 ring-gray-200/60 md:grid-cols-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden md:aspect-auto">
                <Image src={featured.image} alt="" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-10">
                <p className="text-sm font-medium text-blue-600">
                  Featured · {featured.category}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">{featured.title}</h2>
                <p className="mt-3 line-clamp-4 text-gray-600">{featured.excerpt}</p>
                <p className="mt-6 text-sm text-gray-500">
                  {featured.author} · {featured.role} · {featured.readMinutes} min read
                </p>
                <span className="mt-6 inline-flex items-center font-medium text-blue-600">
                  Read article <span className="ml-1 transition-transform group-hover:translate-x-1">-&gt;</span>
                </span>
              </div>
            </Link>
          )}

          {/* Filters */}
          <div role="tablist" aria-label="Filter by category" className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                role="tab"
                aria-selected={active === c}
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active === c
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                    : "bg-white text-gray-700 ring-1 ring-gray-200 hover:ring-blue-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((a) => (
              <ArticleCard key={a.slug} a={a} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
