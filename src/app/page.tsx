import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ArchitectureGroveSection } from "@/components/sections/ArchitectureGroveSection";
import { WhyDifferentSection } from "@/components/sections/WhyDifferentSection";
import { ServicesShowcaseSection } from "@/components/sections/ServicesShowcaseSection";
import { LeadershipDisciplinesSection } from "@/components/sections/LeadershipDisciplinesSection";
import { PackagesIndustriesSection } from "@/components/sections/PackagesIndustriesSection";
import { CapabilitiesArenaSection } from "@/components/sections/CapabilitiesArenaSection";
import { GlitchPipelineSection } from "@/components/sections/GlitchPipelineSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      {/* Interactive Atmospheric Ripple Canvas Hero */}
      <HeroSection />

      {/* I. Our Architecture (Ink) + Drifting Capabilities Strip (Ivory) */}
      <ArchitectureGroveSection />

      {/* Why Tessimo Differs + Free 5-Min Audit Tool (Ivory) */}
      <WhyDifferentSection />

      {/* Products & Services Showcase: Interactive Split Blueprint (Ink) */}
      <ServicesShowcaseSection />

      {/* II. Leadership & Core Disciplines: 3D Flip Cards + Branching Stack (Saffron) */}
      <LeadershipDisciplinesSection />

      {/* III. Engagement Packages Ticket Stack + Target Industry Strips (Ivory) */}
      <PackagesIndustriesSection />

      {/* IV. Matter.js Interactive Capabilities Physics Arena + Drawer (Blue) */}
      <CapabilitiesArenaSection />

      {/* V. Autonomous Pipeline Glitch Console & Marquee (Black) */}
      <GlitchPipelineSection />

      {/* VI. Start a Project: Onboarding Steps + WhatsApp Brief Form (Champagne) */}
      <ContactSection />
    </main>
  );
}
