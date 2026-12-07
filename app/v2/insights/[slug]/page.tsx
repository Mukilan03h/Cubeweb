import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import ArticleCard from "@/components/v2/article-card";
import Cta from "@/components/v2/cta";
import { Eyebrow } from "@/components/v2/ui";
import { articles, getArticle } from "@/lib/articles";
import { rewriteLinks } from "@/lib/v2";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = getArticle((await params).slug);
  if (!a) notFound();

  // Content is our own copy from content/articles.json, not user input.
  const html = rewriteLinks(await marked.parse(a.body));
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 3);

  return (
    <>
      <article className="pt-28 md:pt-36">
        <header className="mx-auto max-w-4xl px-5 text-center sm:px-8" data-reveal>
          <Link href="/v2/insights" className="text-sm text-gray-500 hover:text-gray-900">
            ← All insights
          </Link>
          <div className="mt-8">
            <Eyebrow>{a.category}</Eyebrow>
          </div>
          <h1 className="mt-4 text-[2.5rem] leading-[1.08] text-gray-900 md:text-[3.75rem]">{a.title}</h1>
          <p className="mt-6 text-sm text-gray-500">
            <span className="text-gray-900">{a.author}</span> · {a.role} · {a.readMinutes} min read
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-5xl px-5 sm:px-8" data-reveal>
          <div className="rounded-[32px] bg-gray-100 p-2">
            <div className="relative aspect-[16/9] overflow-hidden rounded-[26px]">
              <Image src={a.image} alt={a.title} fill priority sizes="(min-width: 1024px) 64rem, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div
          className="prose prose-lg mx-auto max-w-3xl px-5 py-16 text-gray-700 prose-headings:font-serif prose-headings:font-normal prose-headings:text-gray-900 prose-h2:text-4xl prose-h3:text-2xl prose-a:text-gray-900 prose-a:underline-offset-4 prose-strong:font-medium prose-strong:text-gray-900 prose-img:rounded-3xl sm:px-8 md:py-20"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </article>

      <section className="border-t border-gray-200 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="mb-12 text-4xl text-gray-900">Related articles</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {related.map((r, i) => (
              <ArticleCard key={r.slug} a={r} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      <Cta lead="Explore what this means" muted="for your business." button="Talk to our team" />
    </>
  );
}
