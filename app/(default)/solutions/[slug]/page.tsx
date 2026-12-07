import { notFound } from "next/navigation";
import DocPage from "@/components/doc-page";
import { getPage, routesFor } from "@/lib/pages";

type Props = { params: Promise<{ slug: string }> };

const guides = [
  { label: "Enterprise AI Solutions Guide", href: "/solutions/ai-solutions" },
  { label: "Enterprise Software Solutions Guide", href: "/solutions/enterprise-software" },
];

export function generateStaticParams() {
  return routesFor("solutions").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const e = getPage(`solutions/${(await params).slug}`);
  return e ? { title: `${e.title} — CubeAI Solutions`, description: e.subtitle } : {};
}

export default async function SolutionGuide({ params }: Props) {
  const { slug } = await params;
  const entry = getPage(`solutions/${slug}`);
  if (!entry) notFound();
  return (
    <DocPage
      entry={entry}
      eyebrow="Solution guide"
      fallbackImage={slug === "ai-solutions" ? "/img/ins-agentic-enterprise.webp" : "/img/prod-orion.webp"}
      back={{ label: "Read our insights", href: "/insights" }}
      asideTitle="Guides"
      aside={guides.map((g) => ({ ...g, active: g.href === `/solutions/${slug}` }))}
      contactTopic={entry.title}
    />
  );
}
