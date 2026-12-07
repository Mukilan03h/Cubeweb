export const metadata = {
  title: "CubeAI Solutions — AI Solutions That Transform Businesses",
  description:
    "Enterprise AI agents, data analytics, vision AI, cybersecurity, IoT and cloud engineering — plus ARIVU LLM, our Tamil-first foundation model.",
};

import Hero from "@/components/hero-home";
import BusinessCategories from "@/components/business-categories";
import LargeTestimonial from "@/components/large-testimonial";
import Industries from "@/components/industries";
import FeaturesPlanet from "@/components/features-planet";
import ArivuSection from "@/components/arivu-section";
import ProcessSteps from "@/components/process-steps";
import WhyChoose from "@/components/why-choose";
import Insights from "@/components/insights";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessCategories />
      <LargeTestimonial />
      <Industries />
      <FeaturesPlanet />
      <ArivuSection />
      <ProcessSteps />
      <WhyChoose />
      <Insights />
      <Cta />
    </>
  );
}
