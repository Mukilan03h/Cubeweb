import Image from "next/image";
import Link from "next/link";

export default function ArticleCard({
  a,
  delay = 0,
}: {
  a: { slug: string; title: string; category: string; excerpt: string; image: string; readMinutes: number; author: string };
  delay?: number;
}) {
  return (
    <Link href={`/v2/insights/${a.slug}`} className="group block" data-reveal style={{ ["--d" as string]: `${delay}ms` }}>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-200">
        <Image src={a.image} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs text-gray-800 backdrop-blur">{a.category}</span>
      </div>
      <h3 className="mt-5 font-serif text-2xl leading-snug text-gray-900 decoration-gray-300 underline-offset-4 group-hover:underline">{a.title}</h3>
      <p className="mt-2 line-clamp-2 text-gray-600">{a.excerpt}</p>
      <p className="mt-3 text-sm text-gray-500">
        {a.author} · {a.readMinutes} min read
      </p>
    </Link>
  );
}
