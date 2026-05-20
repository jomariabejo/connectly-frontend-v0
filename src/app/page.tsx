import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CardsSection } from "@/components/sections/CardsSection";
import { ConversationsSection } from "@/components/sections/ConversationsSection";
import { CTASection } from "@/components/sections/CTASection";
import { CustomizeSection } from "@/components/sections/CustomizeSection";
import { GartnerBanner } from "@/components/sections/GartnerBanner";
import { HeroSection } from "@/components/sections/HeroSection";
import { LinksSection } from "@/components/sections/LinksSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { TourSection } from "@/components/sections/TourSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TourSection />
        <ConversationsSection />
        <CustomizeSection />
        <TestimonialsSection />
        <GartnerBanner />
        <CardsSection />
        <LinksSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
