/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StudioIntro } from './components/StudioIntro';
import { ValueStrip } from './components/ValueStrip';
import { SelectedProjects } from './components/SelectedProjects';
import { ServicesShowcase } from './components/ServicesShowcase';
import { MaterialLibrary } from './components/MaterialLibrary';
import { ProcessSection } from './components/ProcessSection';
import { WhyElite } from './components/WhyElite';
import { ProjectEstimator } from './components/ProjectEstimator';
import { TestimonialsSection } from './components/TestimonialsSection';
import { StudioLocation } from './components/StudioLocation';
import { ConversionSection } from './components/ConversionSection';
import { PersistentConsultationBar } from './components/PersistentConsultationBar';
import { Footer } from './components/Footer';

const ConsultationFunnel = React.lazy(() =>
  import('./components/ConsultationFunnel').then(m => ({ default: m.ConsultationFunnel }))
);

export default function App() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationInitialStep, setConsultationInitialStep] = useState(1);
  const [consultationContext, setConsultationContext] = useState('');

  const handleOpenConsultation = (step: number = 1, context: string = '') => {
    setConsultationInitialStep(step);
    setConsultationContext(context);
    setConsultationOpen(true);
  };

  const handleExploreWork = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenEstimator = () => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F2EED8] text-[#111111] selection:bg-[#E09290] selection:text-[#111111]">
      {/* Interactive Micro-Interactions */}
      <CustomCursor />
      <ScrollProgressBar />

      {/* Editorial Luxury Navigation */}
      <Navbar
        onOpenConsultation={(step) => handleOpenConsultation(step || 1)}
        onOpenEstimator={handleOpenEstimator}
      />

      <main>
        {/* Scene 01 — Cinematic Opening Hero */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation(1)}
          onExploreWork={handleExploreWork}
        />

        {/* Scene 02 — Bhardwaj Properties Introduction */}
        <StudioIntro
          onOpenConsultation={() => handleOpenConsultation(1)}
        />

        {/* Trust & Verified Benchmark Strip */}
        <ValueStrip />

        {/* Scene 03 — Curated Properties Showcase */}
        <SelectedProjects
          onOpenConsultationWithProject={(projectTitle) =>
            handleOpenConsultation(1, `Interested in ${projectTitle}`)
          }
        />

        {/* Scene 04 — Five Core Real Estate Services */}
        <ServicesShowcase
          onOpenConsultationWithService={(serviceTitle) =>
            handleOpenConsultation(2, `Interested in ${serviceTitle}`)
          }
        />

        {/* Scene 05 — Locality & Space Guide (Gaur City 2 & Noida Extension) */}
        <MaterialLibrary />

        {/* Scene 06 — 4-Step Property Search Process */}
        <ProcessSection />

        {/* Scene 07 — Why Bhardwaj Properties */}
        <WhyElite
          onOpenConsultation={() => handleOpenConsultation(1)}
        />

        {/* Budget-Based Property Finder */}
        <ProjectEstimator
          onOpenConsultationWithEstimate={(estimateSummary) =>
            handleOpenConsultation(3, estimateSummary)
          }
        />

        {/* Scene 08 — Client Testimonials (4.8★ / 202 Reviews) */}
        <TestimonialsSection />

        {/* Scene 09 — Office Location & Online Presence (14th Avenue, Gaur City 2) */}
        <StudioLocation
          onOpenConsultation={() => handleOpenConsultation(1)}
        />

        {/* Scene 10 — Final Cinematic Conversion */}
        <ConversionSection
          onOpenConsultation={() => handleOpenConsultation(1)}
        />
      </main>

      {/* Editorial Footer */}
      <Footer
        onOpenConsultation={() => handleOpenConsultation(1)}
      />

      {/* Floating Luxury WhatsApp & Consultation Conversion Triggers */}
      <PersistentConsultationBar
        onOpenConsultation={() => handleOpenConsultation(1)}
      />

      {/* Multi-step High-Converting Consultation Booking Modal */}
      {consultationOpen && (
        <React.Suspense fallback={null}>
          <ConsultationFunnel
            isOpen={consultationOpen}
            onClose={() => setConsultationOpen(false)}
            initialStep={consultationInitialStep}
            initialContext={consultationContext}
          />
        </React.Suspense>
      )}
    </div>
  );
}
