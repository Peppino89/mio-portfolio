import ExperienceSection from "@/components/ExperienceSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ProjectSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillSection";

export default function Home() {
  return (
   
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <SkillsSection />
      <ProjectSection />
      <ExperienceSection/>
    </main>
  );
}
