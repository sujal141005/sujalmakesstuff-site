import { Header } from "@/components/header-1";
import { HeroGeometric } from "@/components/shape-landing-hero";
import { RealEstateMediaSection } from "@/components/sections/real-estate-media";
import { PortraitsPetsEventsSection } from "@/components/sections/portraits-pets-events";
import { Custom3DPrintingSection } from "@/components/sections/custom-3d-printing";
import { ThemeTransition } from "@/components/theme-transition";
import { PortfolioSection } from "@/components/sections/portfolio";
import { ContactSection } from "@/components/contact";
import { Footer } from "@/components/sections/footer";
import { PageTransition } from "@/components/page-transition";

export default function Home() {
  return (
    <PageTransition>
      <div id="top" className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1">
          <HeroGeometric />
          <RealEstateMediaSection />
          <PortraitsPetsEventsSection />
          <Custom3DPrintingSection />
          <ThemeTransition />
          <PortfolioSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
