import { notFound } from "next/navigation";
import DocPage from "@/components/doc-page";
import { getPage, routesFor } from "@/lib/pages";
import { services } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return routesFor("services").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const e = getPage(`services/${(await params).slug}`);
  return e ? { title: `${e.title} — CubeAI Solutions`, description: e.subtitle } : {};
}

export default async function ServiceDetail({ params }: Props) {
  const { slug } = await params;
  const entry = getPage(`services/${slug}`);
  const service = services.find((s) => s.id === slug);
  if (!entry || !service) notFound();
  return (
    <DocPage
      entry={entry}
      eyebrow={`Service · ${service.code}`}
      fallbackImage={service.image}
      back={{ label: "All services", href: "/services" }}
      asideTitle="Our services"
      aside={services.map((s) => ({ label: `${s.code} — ${s.name}`, href: `/services/${s.id}`, active: s.id === slug }))}
      contactTopic={`Service: ${service.code}`}
    />
  );
}
