import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Parallax from "@/components/parallax";
import ArticleCard from "@/components/article-card";
import Cta from "@/components/cta";
import { articles, getArticle } from "@/lib/articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) return {};
  return { title: `${a.title} — CubeAI Insights`, description: a.excerpt };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  // Content is our own copy from content/articles.json, not user input.
  const html = await marked.parse(a.body);
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article>
        <header className="relative isolate overflow-hidden bg-gray-900 pb-40 pt-36 md:pb-52 md:pt-44">
          <Parallax speed={0.35} className="absolute -inset-y-[25%] inset-x-0 -z-20" aria-hidden="true">
            <Image src={a.image} alt="" fill priority sizes="100vw" className="object-cover opacity-25 blur-[2px]" />
          </Parallax>
          <div className="absolute inset-0 -z-10 bg-linear-to-b from-gray-900/50 to-gray-900" aria-hidden="true" />
          <Parallax speed={-0.15} className="pointer-events-none absolute -top-20 left-1/2 -z-10 -ml-[400px]" aria-hidden="true">
            <div className="h-96 w-96 rounded-full bg-blue-500 opacity-40 blur-[140px]" />
          </Parallax>
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Link href="/insights" className="text-sm font-medium text-blue-300 hover:text-blue-200">
              &lt;- Insights
            </Link>
            <p className="mt-6 text-sm font-semibold tracking-wide text-blue-300">{a.category}</p>
            <h1 className="mt-2 text-3xl font-bold text-white md:text-5xl">{a.title}</h1>
            <p className="mt-6 text-sm text-gray-300">
              <span className="font-medium text-white">{a.author}</span> · {a.role} · {a.readMinutes} min read
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="relative -mt-28 aspect-[16/9] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-black/5 md:-mt-40">
            <Image src={a.image} alt={a.title} fill sizes="(min-width: 768px) 768px, 100vw" className="object-cover" />
          </div>
          <div
            className="prose prose-lg prose-gray mx-auto py-12 prose-headings:tracking-tight prose-a:text-blue-600 prose-img:rounded-xl md:py-16"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </div>
      </article>

      <section className="border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-20">
          <h2 className="mb-8 text-2xl font-bold">Related articles</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((r) => (
              <ArticleCard key={r.slug} a={r} />
            ))}
          </div>
        </div>
      </section>

      <Cta title="Explore what this means for your business" button="Talk to our team" />
    </>
  );
}
