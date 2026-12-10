/**
 * Página 404 para rutas inexistentes
 */

import React from 'react';
import { Link, useNavigate } from 'react-router';
import { FiArrowLeft, FiHome } from 'react-icons/fi';
import { useSeo } from '../../hooks';

const POPULAR_PAGES = [
  { title: 'Inicio', path: '/', description: 'Volver a la página principal', icon: '🏠' },
  { title: 'Proyectos', path: '/projects', description: 'Mira mis trabajos recientes', icon: '💼' },
  { title: 'Certificaciones', path: '/certifications', description: 'Mi formación continua', icon: '🎓' },
  { title: 'Contacto', path: '/contact', description: 'Ponte en contacto', icon: '📧' },
];

const NotFound: React.FC = () => {
  useSeo();
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="min-h-screen pt-16 bg-black bg-gradient-dark bg-fixed flex items-center justify-center animate-fade-in">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-12">
        <div className="text-8xl md:text-9xl font-bold text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple bg-clip-text">
          404
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">Página no encontrada</h1>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            La página que buscas no existe o fue movida. Te ayudo a volver al camino.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-cyan text-gray-900 font-semibold rounded-xl hover:bg-accent-cyan/90 hover:-translate-y-1 transition-all duration-300"
          >
            <FiArrowLeft aria-hidden="true" /> Volver
          </button>
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-accent-cyan text-accent-cyan font-semibold rounded-xl hover:bg-accent-cyan hover:text-gray-900 hover:-translate-y-1 transition-all duration-300"
          >
            <FiHome aria-hidden="true" /> Ir al inicio
          </Link>
        </div>

        <div className="space-y-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Páginas populares</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {POPULAR_PAGES.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className="group bg-gradient-card-dark backdrop-blur-xl border border-border-light rounded-xl p-6 transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300" aria-hidden="true">{page.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors duration-300">{page.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{page.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
