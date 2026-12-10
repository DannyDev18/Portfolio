import React from 'react';
import { Link } from 'react-router';

interface CallToActionProps {
  title: string;
  description: string;
  primary: { label: string; to: string };
  secondary?: { label: string; to: string };
}

/** Bloque de llamada a la acción al final de las páginas */
const CallToAction: React.FC<CallToActionProps> = ({ title, description, primary, secondary }) => (
  <section className="py-20 lg:py-32 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/10 via-accent-blue/10 to-accent-purple/10" aria-hidden="true" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">{title}</h2>
      <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">{description}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to={primary.to}
          className="px-8 py-4 bg-accent-cyan text-gray-900 font-semibold rounded-xl hover:bg-accent-cyan/90 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/25"
        >
          {primary.label}
        </Link>
        {secondary && (
          <Link
            to={secondary.to}
            className="px-8 py-4 border-2 border-accent-cyan text-accent-cyan font-semibold rounded-xl hover:bg-accent-cyan hover:text-gray-900 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/25"
          >
            {secondary.label}
          </Link>
        )}
      </div>
    </div>
  </section>
);

export default CallToAction;
