import HeroSection from "@/components/sections/hero-section";
import PricingComparatorSection from "@/components/sections/pricing-comparator-section";
import PricingSection from "@/components/sections/pricing-section";
import TestimonialSection from "@/components/sections/stats-section";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <HeroSection />

      <TestimonialSection />

      <PricingSection />

      <PricingComparatorSection />
    </>
  );
}
