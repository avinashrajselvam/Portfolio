import Navigation from '@/components/ui/Navigation';
import CustomCursor from '@/components/ui/CustomCursor';
import Footer from '@/components/ui/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import JourneySection from '@/components/sections/JourneySection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import VenturesSection from '@/components/sections/VenturesSection';
import ExpertiseSection from '@/components/sections/ExpertiseSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import EducationSection from '@/components/sections/EducationSection';
import ContactSection from '@/components/sections/ContactSection';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-obsidian text-ice">
      <CustomCursor />
      <Navigation />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <ExperienceSection />
        <VenturesSection />
        <ExpertiseSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
