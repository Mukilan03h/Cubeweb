import Link from "next/link";
import { articles } from "@/lib/articles";
import ArticleCard from "@/components/article-card";

export default function Insights() {
  return (
    <section id="insights" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-12 md:py-20">
          <div className="mx-auto max-w-3xl pb-12 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">From our blog</h2>
            <p className="mt-4 text-lg text-gray-700">
              Stay updated with the latest trends, insights, and innovations in AI and technology.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <ArticleCard key={a.slug} a={a} delay={i * 100} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link className="btn bg-white text-gray-800 shadow-sm hover:bg-gray-50" href="/insights">
              View all articles
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
