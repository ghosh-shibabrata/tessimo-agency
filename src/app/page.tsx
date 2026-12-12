import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ArchitectureGroveSection } from "@/components/sections/ArchitectureGroveSection";
import { WhyDifferentSection } from "@/components/sections/WhyDifferentSection";
import { ServicesShowcaseSection } from "@/components/sections/ServicesShowcaseSection";
import { LeadershipDisciplinesSection } from "@/components/sections/LeadershipDisciplinesSection";
import { PackagesIndustriesSection } from "@/components/sections/PackagesIndustriesSection";
import { CapabilitiesArenaSection } from "@/components/sections/CapabilitiesArenaSection";
import { GlitchPipelineSection } from "@/components/sections/GlitchPipelineSection";
import { CareersSection } from "@/components/sections/CareersSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHoistStage } from "@/components/brand/SectionHoistStage";

export default function Home() {
  return (
    <main className="w-full overflow-x-clip">
      {/* Interactive Neural Constellation & Telemetry Hero */}
      <HeroSection />

      {/* Seamless Dark Horizon Buffer so #architecture leaping ridge clears Hero bottom text */}
      <div className="h-24 sm:h-32 bg-[#050D13]" aria-hidden="true" />

      {/* I. System Architecture (Ink) + Slow-Mo Showcase Strip (Ivory) */}
      <SectionHoistStage
        shape="wave"
        fillColor="#0B1A24"
        accentColor="#2DD4BF"
        pose="hoist"
        surface="dark"
        tag="Explore core"
        alignClass="right-[6%] sm:right-[11%]"
        delaySec={0}
        tiltDir={1}
      >
        <ArchitectureGroveSection />
      </SectionHoistStage>

      {/* Why Tessimo Differs + Free 5-Min Audit Tool (Ivory) */}
      <SectionHoistStage
        shape="chamfer"
        fillColor="#F3EEE4"
        accentColor="#E8900C"
        pose="onehand"
        surface="light"
        tag="Free audit"
        alignClass="right-[8%] sm:right-[13%]"
        delaySec={0.5}
        tiltDir={-1}
      >
        <WhyDifferentSection />
      </SectionHoistStage>

      {/* Our Services: 6 Practices Auto-Swapping Deck + Retainers + Blueprints (Ink) */}
      <SectionHoistStage
        shape="cantilever"
        fillColor="#0B1A24"
        accentColor="#E8900C"
        pose="hoist"
        surface="dark"
        tag="6 practices"
        alignClass="right-[6%] sm:right-[10%]"
        delaySec={0.9}
        tiltDir={1}
        preserveSticky
      >
        <ServicesShowcaseSection />
      </SectionHoistStage>

      {/* II. Leadership & Core Disciplines: 3D Flip Cards + Branching Stack (Saffron) */}
      <SectionHoistStage
        shape="peaks"
        fillColor="#E8900C"
        accentColor="#0B1A24"
        pose="dangle"
        surface="saffron"
        tag="Founder-led"
        alignClass="right-[8%] sm:right-[14%]"
        delaySec={0.3}
        tiltDir={-1}
      >
        <LeadershipDisciplinesSection />
      </SectionHoistStage>

      {/* III. Engagement Packages Ticket Stack + Target Industry Strips (Ivory) */}
      <SectionHoistStage
        shape="bevel"
        fillColor="#F3EEE4"
        accentColor="#12609C"
        pose="hoist"
        surface="light"
        tag="Tailored scope"
        alignClass="right-[6%] sm:right-[11%]"
        delaySec={0.8}
        tiltDir={1}
      >
        <PackagesIndustriesSection />
      </SectionHoistStage>

      {/* IV. Matter.js Interactive Capabilities Physics Arena + Drawer (Blue) */}
      <SectionHoistStage
        shape="wave"
        fillColor="#12609C"
        accentColor="#2DD4BF"
        pose="dangle"
        surface="blue"
        tag="Play around!"
        alignClass="right-[8%] sm:right-[13%]"
        delaySec={1.3}
        tiltDir={-1}
      >
        <CapabilitiesArenaSection />
      </SectionHoistStage>

      {/* V. Autonomous Pipeline Glitch Console & Marquee (Black) */}
      <SectionHoistStage
        shape="chamfer"
        fillColor="#060708"
        accentColor="#E8900C"
        pose="peek"
        surface="dark"
        tag="Runs 24/7"
        alignClass="right-[6%] sm:right-[10%]"
        delaySec={0.4}
        tiltDir={1}
      >
        <GlitchPipelineSection />
      </SectionHoistStage>

      {/* VI. Careers & Open Talent Tracks (Ivory) */}
      <SectionHoistStage
        shape="cantilever"
        fillColor="#F3EEE4"
        accentColor="#E8900C"
        pose="hoist"
        surface="light"
        tag="We're hiring"
        alignClass="right-[7%] sm:right-[11%]"
        delaySec={0.6}
        tiltDir={-1}
      >
        <CareersSection />
      </SectionHoistStage>

      {/* VII. Start a Project: Onboarding Steps + WhatsApp Brief Form (Champagne) */}
      <SectionHoistStage
        shape="arch"
        fillColor="#D9B878"
        accentColor="#0B1A24"
        pose="hoist"
        surface="light"
        tag="Say hello!"
        alignClass="right-[8%] sm:right-[12%]"
        delaySec={1.1}
        tiltDir={1}
      >
        <ContactSection />
      </SectionHoistStage>
    </main>
  );
}
