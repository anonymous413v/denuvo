import type { Metadata } from "next";
import HeroSection from "@/app/components/sections/HeroSection";
import WhyChooseSection from "@/app/components/sections/WhyChooseSection";
import FeaturesSection from "@/app/components/sections/FeaturesSection";
import WorkflowSection from "@/app/components/sections/WorkflowSection";
import BenefitsSection from "@/app/components/sections/BenefitsSection";
import TestimonialsSection from "@/app/components/sections/TestimonialsSection";
import FAQSection from "@/app/components/sections/FAQSection";
import CTASection from "@/app/components/sections/CTASection";

export const metadata: Metadata = {
  title: "Restaurant Billing & Management Software",
  description:
    "Denura Technologies helps restaurants, cafes, food courts, and cloud kitchens manage billing, orders, inventory, and analytics from one powerful platform.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <FeaturesSection />
      <WorkflowSection />
      <BenefitsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
}
