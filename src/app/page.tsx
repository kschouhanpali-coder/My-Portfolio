import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutEducationSection } from "@/components/AboutEducationSection";
import {
  ExperienceSection,
  SkillsSection,
} from "@/components/SkillsExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactFooterSection } from "@/components/ContactFooterSection";

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        {/* 1. Home */}
        <HeroSection />
        {/* 2. About */}
        <AboutEducationSection />
        {/* 3. Work (Experience & Training) */}
        <ExperienceSection />
        {/* 4. Projects */}
        <ProjectsSection />
        {/* 5. Skills */}
        <SkillsSection />
        {/* 6. Contact */}
        <ContactFooterSection />
      </main>
    </div>
  );
}
