import Navigation from "@/components/Navigation";
import AboutSection from "@/components/AboutSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ArtSection from "@/components/ArtSection";
import SocialLinks from "@/components/SocialLinks";
import ScrollMascot from "@/components/ScrollMascot";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <ScrollMascot />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ExperienceSection />
      <ArtSection />
      <SocialLinks />
      <Footer />
    </div>
  );
};

export default Index;
