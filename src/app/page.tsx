import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ScrollShowcase3D } from "@/components/ScrollShowcase3D";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResearchSection } from "@/components/ResearchSection";
import { SkillsSection } from "@/components/SkillsSection";
import { EditorialGallerySection } from "@/components/EditorialGallerySection";
import { AboutExperienceSection } from "@/components/AboutExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col overflow-x-clip w-full">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ScrollShowcase3D />
        <ProjectsSection />
        <ResearchSection />
        <SkillsSection />
        <EditorialGallerySection />
        <AboutExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
