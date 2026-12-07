import PageHero from "@/components/v2/page-hero";
import InsightsBrowser from "@/components/v2/insights-browser";
import Cta from "@/components/v2/cta";
import { summaries } from "@/lib/articles";

export const metadata = {
  title: "Insights & Knowledge Hub",
  description: "Expert perspectives on artificial intelligence, emerging technologies, and digital transformation strategies.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & knowledge hub"
        lead="AI trends, ML innovations"
        muted="& industry insights."
        text="Dive into expert perspectives on artificial intelligence, emerging technologies, and digital transformation strategies."
        image="/img/ins-llm.webp"
      />
      <InsightsBrowser articles={summaries()} />
      <Cta lead="Turn these ideas" muted="into your roadmap." button="Talk to our team" />
    </>
  );
}
