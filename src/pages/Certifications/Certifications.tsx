/**
 * Página de certificaciones con vista y descarga de cada certificado en PDF
 */

import React from 'react';
import { FiDownload, FiExternalLink } from 'react-icons/fi';
import { useSeo, useScrollAnimation } from '../../hooks';
import { CERTIFICATIONS } from '../../constants';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';
import CallToAction from '../../components/UI/CallToAction';

const sortedCertifications = [...CERTIFICATIONS].sort((a, b) => dateSortKey(b.issuedDate) - dateSortKey(a.issuedDate));

const Certifications: React.FC = () => {
  useSeo('/certifications');
  const [gridRef, gridVisible] = useScrollAnimation<HTMLElement>();

  return (
    <div className="min-h-screen pt-16 bg-black bg-gradient-dark bg-fixed">
      <PageHeader
        title="Certificaciones"
        subtitle="Formación continua y especialización profesional"
        description="Cada certificación representa un compromiso con el aprendizaje y la mejora constante en tecnologías modernas y metodologías de trabajo."
      />

      <section
        ref={gridRef}
        className={`py-16 px-4 transition-all duration-700 ease-out ${gridVisible ? 'animate-fade-in' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedCertifications.map((certification, index) => (
            <article
              key={certification.id}
              className="bg-bg-card backdrop-blur-xl border border-border-light rounded-xl p-6 shadow-2xl transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-2 animate-scale-in flex flex-col h-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="text-3xl w-14 h-14 flex-shrink-0 flex items-center justify-center bg-white/8 rounded-lg" aria-hidden="true">
                  {certification.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white mb-2">{certification.title}</h2>
                  <p className="text-sm text-text-secondary font-medium">{certification.issuer}</p>
                </div>
              </div>

              <dl className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm mb-6">
                <dt className="text-text-muted">Emitido:</dt>
                <dd className="text-text-secondary">
                  <time dateTime={certification.issuedDate}>{formatDate(certification.issuedDate, 'day')}</time>
                </dd>
                {certification.hours && (
                  <>
                    <dt className="text-text-muted">Duración:</dt>
                    <dd className="text-text-secondary">{certification.hours} horas</dd>
                  </>
                )}
                {certification.credentialId && (
                  <>
                    <dt className="text-text-muted">ID:</dt>
                    <dd className="text-text-secondary font-mono break-all">{certification.credentialId}</dd>
                  </>
                )}
              </dl>

              <ul className="flex flex-wrap gap-2 mb-6" aria-label="Habilidades">
                {certification.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-2 py-1 text-xs font-medium text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 mt-auto">
                <a
                  href={certification.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-accent-cyan text-gray-900 text-sm font-semibold rounded-lg hover:bg-accent-cyan/90 hover:-translate-y-0.5 transition-all duration-300"
                  aria-label={`Ver certificado ${certification.title}`}
                >
                  <FiExternalLink aria-hidden="true" /> Ver
                </a>
                <a
                  href={certification.pdfUrl}
                  download={certification.pdfFilename}
                  className="inline-flex items-center gap-2 px-4 py-2 border border-accent-cyan text-accent-cyan text-sm font-semibold rounded-lg hover:bg-accent-cyan hover:text-gray-900 hover:-translate-y-0.5 transition-all duration-300"
                  aria-label={`Descargar certificado ${certification.title}`}
                >
                  <FiDownload aria-hidden="true" /> Descargar
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CallToAction
        title="Aprendizaje continuo"
        description="Estas certificaciones complementan la experiencia práctica que puedes ver en mis proyectos."
        primary={{ label: 'Ver proyectos', to: '/projects' }}
        secondary={{ label: 'Contáctame', to: '/contact' }}
      />
    </div>
  );
};

export default Certifications;
