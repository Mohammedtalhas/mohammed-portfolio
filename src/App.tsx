import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ServicesAndPackages } from './components/ServicesAndPackages';
import { InteractiveStackEstimator } from './components/InteractiveStackEstimator';
import { AboutAndExperience } from './components/AboutAndExperience';
import { ClientTestimonials } from './components/ClientTestimonials';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ThreeBackground } from './components/ThreeBackground';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return true; // Default to dark aesthetic
    }
    return true;
  });

  const [attachedScope, setAttachedScope] = useState<string>('');
  const [techFilter, setTechFilter] = useState<string>('');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const handleApplyEstimateToInquiry = (scopeText: string) => {
    setAttachedScope(scopeText);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProjectForQuote = (projectName: string) => {
    const scopeText = `Inquiry based on case study: "${projectName}". I would like to explore a similar architecture and timeline.`;
    handleApplyEstimateToInquiry(scopeText);
  };

  const handleSelectService = (serviceName: string) => {
    const scopeText = `Selected Service Model: "${serviceName}". Ready to review timeline and technical specifications.`;
    handleApplyEstimateToInquiry(scopeText);
  };

  const handleOpenEstimator = () => {
    const estimatorElem = document.getElementById('estimator');
    if (estimatorElem) {
      estimatorElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFilterProjectsByTech = (techName: string) => {
    // Extract concise keyword e.g. "Flutter" from "Flutter & Dart"
    const keyword = techName.split('&')[0].trim().split(' ')[0];
    setTechFilter(keyword);
    const projElem = document.getElementById('projects');
    if (projElem) {
      projElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-[#080B11] text-neutral-900 dark:text-neutral-100 flex flex-col selection:bg-amber-400/20 selection:text-amber-400 relative">
      {/* 3D Interactive WebGL Wireframe Background */}
      <ThreeBackground darkMode={darkMode} />

      <Navbar
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        onOpenEstimator={handleOpenEstimator}
      />

      <main className="flex-1 relative z-10">
        <Hero onOpenEstimator={handleOpenEstimator} />
        <ProjectsSection
          onSelectProjectForQuote={handleSelectProjectForQuote}
          externalFilter={techFilter}
          onClearExternalFilter={() => setTechFilter('')}
        />
        <SkillsSection onFilterProjectsByTech={handleFilterProjectsByTech} />
        <ServicesAndPackages onSelectService={handleSelectService} />
        <InteractiveStackEstimator onApplyEstimateToInquiry={handleApplyEstimateToInquiry} />
        <AboutAndExperience />
        <ClientTestimonials />
        <ContactSection
          attachedScope={attachedScope}
          onClearScope={() => setAttachedScope('')}
        />
      </main>

      <Footer />
    </div>
  );
}

