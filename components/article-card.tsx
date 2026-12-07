import Image from "next/image";
import Link from "next/link";

export type ArticleSummary = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  role: string;
  image: string;
  readMinutes: number;
};

export default function ArticleCard({
  a,
  delay,
}: {
  a: ArticleSummary;
  delay?: number;
}) {
  return (
    <Link
      href={`/insights/${a.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg shadow-black/[0.03] ring-1 ring-gray-200/60 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/10"
      {...(delay !== undefined ? { "data-aos": "zoom-y-out", "data-aos-delay": delay } : {})}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={a.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex grow flex-col p-5">
        <p className="text-sm font-medium text-blue-600">{a.category}</p>
        <h3 className="mt-1 font-bold text-gray-900">{a.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-gray-600">{a.excerpt}</p>
        <p className="mt-auto pt-4 text-xs text-gray-500">
          {a.author} · {a.readMinutes} min read
        </p>
      </div>
    </Link>
  );
}
