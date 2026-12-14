"use client";

import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import ProjectsSection from "./ProjectsSection";
import AboutSection from "./AboutSection";
import ContactSection from "./ContactSection";
import SectionDivider from "../reusable/SectionDivider";

export default function Portfolio() {
  return (
    <main className="min-h-screen overflow-hidden px-5 text-white sm:px-8 lg:px-10">
      <Navigation />
      <HeroSection />
      <SectionDivider />
      <ServicesSection />
      <SectionDivider />
      <ProjectsSection />
      <SectionDivider />
      <AboutSection />
      {/* <SectionDivider /> */}
      <ContactSection />
    </main>
  );
}
