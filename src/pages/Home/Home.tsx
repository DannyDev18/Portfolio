/**
 * Página de inicio: presentación, proyectos destacados, habilidades y contacto
 */

import React from 'react';
import { useSeo } from '../../hooks';
import HeroSection from './components/HeroSection';
import FeaturedProjects from './components/FeaturedProjects';
import SkillsSection from './components/SkillsSection';
import CTASection from './components/CTASection';

const Home: React.FC = () => {
  useSeo('/');

  return (
    <div className="min-h-screen pt-16 bg-black animate-fade-in">
      <HeroSection />
      <FeaturedProjects />
      <SkillsSection />
      <CTASection />
    </div>
  );
};

export default Home;
