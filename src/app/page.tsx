import { AboutSection } from "@/components/portfolio/about-section";
import { AchievementsSection } from "@/components/portfolio/achievements-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { ServicesSection } from "@/components/portfolio/services-section";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { SkillsSection } from "@/components/portfolio/skills-section";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsSection />
        <ServicesSection />
        <AchievementsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
