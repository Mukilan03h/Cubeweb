import PageHero from "@/components/page-hero";
import InsightsBrowser from "@/components/insights-browser";
import Cta from "@/components/cta";
import { summaries } from "@/lib/articles";

export const metadata = {
  title: "Insights & Knowledge Hub — CubeAI Solutions",
  description:
    "Expert perspectives on artificial intelligence, emerging technologies, and digital transformation strategies.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights & knowledge hub"
        title="AI trends, ML innovations &"
        accent="industry insights"
        text="Dive into expert perspectives on artificial intelligence, emerging technologies, and digital transformation strategies."
        image="/img/ins-llm.webp"
      />
      <InsightsBrowser articles={summaries()} />
      <Cta title="Turn these ideas into your roadmap" button="Talk to our team" />
    </>
  );
}
