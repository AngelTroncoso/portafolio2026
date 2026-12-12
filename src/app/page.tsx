"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { MetricsBand } from "@/components/sections/MetricsBand";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HuggingFaceSection } from "@/components/sections/HuggingFaceSection";
import { GitHubProjectsSection } from "@/components/sections/GitHubProjectsSection";
import { PowerBISection } from "@/components/sections/PowerBISection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CVPrintModal } from "@/components/sections/CVPrintModal";

export default function HomePage() {
  const [cvOpen, setCvOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-cosmos-950 cosmic-grid">
      <Navbar onOpenCV={() => setCvOpen(true)} />

      <main className="no-print">
        <HeroSection onOpenCV={() => setCvOpen(true)} />
        <MetricsBand />
        <ExperienceSection />
        <HuggingFaceSection />
        <GitHubProjectsSection />
        <PowerBISection />
        <CertificationsSection />
        <ContactSection onOpenCV={() => setCvOpen(true)} />
      </main>

      <Footer />

      <CVPrintModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}
