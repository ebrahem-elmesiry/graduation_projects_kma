import { HeroSection } from "@/app/components/HeroSection";
import { TrustSection } from "@/app/components/TrustSection";
import { ProjectsSection } from "@/app/components/ProjectsSection";
import { PortfolioSection } from "@/app/components/PortfolioSection";
import { ChaptersSection } from "@/app/components/ChaptersSection";
import { PricingSection } from "@/app/components/PricingSection";
import { FAQSection } from "@/app/components/FAQSection";
import { ContactSection } from "@/app/components/ContactSection";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f9fc]">
      <HeroSection />
      <TrustSection />
      <ProjectsSection />
      <PortfolioSection />
      <ChaptersSection />
      <PricingSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
