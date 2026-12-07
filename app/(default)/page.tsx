export const metadata = {
  title: "CubeAI Solutions — AI Solutions That Transform Businesses",
  description: "Agentic AI, data, vision, cloud and Tamil-first language intelligence.",
};

import Hero from "@/components/hero-home";
import BusinessCategories from "@/components/business-categories";
import FeaturesPlanet from "@/components/features-planet";
import LargeTestimonial from "@/components/large-testimonial";
import Insights from "@/components/insights";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <BusinessCategories />
      <FeaturesPlanet />
      <LargeTestimonial />
      <Insights />
      <Cta />
    </>
  );
}
