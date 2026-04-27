import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import LogoStrip from "@/components/sections/LogoStrip";
import SolutionsSection from "@/components/sections/SolutionsSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import OutcomesSection from "@/components/sections/OutcomesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/Footer";

/**
 * Landing page section order (mirrors Accredian Enterprise IA):
 *
 * 1. Navbar          — Fixed navigation + CTA
 * 2. Hero            — Value prop + social proof numbers
 * 3. LogoStrip       — Credibility via recognisable client names
 * 4. Solutions       — Problem/solution framing (why us)
 * 5. Programs        — Tabbed program catalog (the product)
 * 6. Outcomes        — Impact metrics + how it works (proof)
 * 7. Testimonials    — Direct quotes from L&D leaders (trust)
 * 8. About           — Credibility and differentiators
 * 9. Contact         — Lead capture form (conversion)
 * 10. Footer         — Nav + legal + secondary CTA
 */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LogoStrip />
        <SolutionsSection />
        <ProgramsSection />
        <OutcomesSection />
        <TestimonialsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
