import { notFound } from "next/navigation";
import DocPage from "@/components/doc-page";
import { getPage, routesFor } from "@/lib/pages";
import { industries } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return routesFor("industries").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const e = getPage(`industries/${(await params).slug}`);
  return e ? { title: `AI for ${e.title} — CubeAI Solutions`, description: e.subtitle } : {};
}

export default async function IndustryDetail({ params }: Props) {
  const { slug } = await params;
  const entry = getPage(`industries/${slug}`);
  if (!entry) notFound();
  return (
    <DocPage
      entry={entry}
      eyebrow="Industry"
      fallbackImage="/img/ins-data.webp"
      back={{ label: "All industries", href: "/#industries" }}
      asideTitle="Industries"
      aside={industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}`, active: i.slug === slug }))}
      contactTopic={`Industry: ${entry.title}`}
    />
  );
}
