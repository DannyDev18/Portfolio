/**
 * Componente raíz: enrutamiento y layout global (navbar, contenido, footer).
 * Cada página se carga de forma diferida y define su propio título con useSeo.
 */

import React, { Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router';

import './styles/globals.css';

import Navbar from './components/Navigation/Navbar';
import Footer from './components/Footer/Footer';
import LoadingSpinner from './components/UI/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import { useRevealObserver } from './hooks/motion';

const Home = React.lazy(() => import('./pages/Home/Home'));
const About = React.lazy(() => import('./pages/About/About'));
const Projects = React.lazy(() => import('./pages/Projects/Projects'));
const Certifications = React.lazy(() => import('./pages/Certifications/Certifications'));
const Hackathons = React.lazy(() => import('./pages/Hackathons/Hackathons'));
const Contact = React.lazy(() => import('./pages/Contact/Contact'));
const NotFound = React.lazy(() => import('./pages/NotFound/NotFound'));

/** Lleva el scroll arriba en cada cambio de ruta */
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const PageFallback: React.FC = () => (
  <div className="container-page flex min-h-[60vh] items-center">
    <LoadingSpinner />
  </div>
);

export const AppRoutes: React.FC = () => {
  useRevealObserver();
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <a
        href="#contenido"
        className="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50"
      >
        Saltar al contenido
      </a>
      <Navbar />

      <main id="contenido" className="flex-1 scroll-mt-24">
        <ErrorBoundary>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/hackathons" element={<Hackathons />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

const App: React.FC = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default App;
