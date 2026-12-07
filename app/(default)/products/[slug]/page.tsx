import { notFound } from "next/navigation";
import DocPage from "@/components/doc-page";
import { getPage, routesFor } from "@/lib/pages";
import { products } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return routesFor("products").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const e = getPage(`products/${(await params).slug}`);
  return e ? { title: `${e.title} — CubeAI Solutions`, description: e.subtitle } : {};
}

export default async function ProductDetail({ params }: Props) {
  const { slug } = await params;
  const entry = getPage(`products/${slug}`);
  if (!entry) notFound();
  return (
    <DocPage
      entry={entry}
      eyebrow="Product"
      fallbackImage="/img/prod-orion.webp"
      back={{ label: "All products", href: "/products" }}
      asideTitle="Our products"
      aside={products.map((p) => ({ label: p.name, href: p.href, active: p.href === `/products/${slug}` }))}
      contactTopic={`Product: ${entry.title}`}
    />
  );
}
