/**
 * Página de contacto: canales directos, redes y descarga del CV
 */

import React from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FiDownload, FiEye, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { useSeo, useScrollAnimation } from '../../hooks';
import { PERSONAL_INFO, WHATSAPP_CONFIG } from '../../constants';
import PageHeader from '../../components/UI/PageHeader';
import StatsGrid from '../../components/UI/StatsGrid';

const externalLink = { target: '_blank', rel: 'noopener noreferrer' } as const;

const Contact: React.FC = () => {
  useSeo('/contact');
  const [infoRef, infoVisible] = useScrollAnimation<HTMLDivElement>();
  const [cvRef, cvVisible] = useScrollAnimation<HTMLElement>();

  const directContacts = [
    {
      label: 'WhatsApp',
      value: PERSONAL_INFO.phone,
      href: WHATSAPP_CONFIG.url(),
      icon: <FaWhatsapp />,
      external: true,
    },
    ...(PERSONAL_INFO.email
      ? [{ label: 'Email', value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}`, icon: <FiMail />, external: false }]
      : []),
    { label: 'Teléfono', value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}`, icon: <FiPhone />, external: false },
    { label: 'Ubicación', value: PERSONAL_INFO.location, icon: <FiMapPin /> },
  ];

  const socialLinks = [
    { name: 'LinkedIn', url: PERSONAL_INFO.social.linkedin, icon: <FaLinkedin /> },
    { name: 'GitHub', url: PERSONAL_INFO.social.github, icon: <FaGithub /> },
  ];

  const resumeHighlights = [
    { icon: '👨‍💻', label: 'Experiencia profesional' },
    { icon: '🎓', label: 'Formación y certificaciones' },
    { icon: '💼', label: 'Proyectos destacados' },
    { icon: '🛠️', label: 'Habilidades técnicas' },
  ];

  return (
    <div className="min-h-screen pt-16 bg-black bg-gradient-dark bg-fixed">
      <PageHeader
        title="Contacto"
        subtitle="Conversemos sobre tu próximo proyecto"
        description="Siempre estoy abierto a nuevos proyectos y colaboraciones. Si tienes una idea concreta o solo quieres conversar sobre posibilidades, me encantará saber de ti."
      />

      <section className="py-16 px-4">
        <div
          ref={infoRef}
          className={`max-w-4xl mx-auto space-y-8 transition-all duration-700 ease-out ${infoVisible ? 'animate-fade-in' : 'opacity-0 translate-y-8'}`}
        >
          <div className="bg-gradient-card-dark backdrop-blur-xl border border-border-light rounded-xl p-8 shadow-2xl">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
              <span aria-hidden="true">📞</span> Contacto directo
            </h2>
            <ul className="space-y-4">
              {directContacts.map((contact) => (
                <li key={contact.label} className="flex items-center gap-4 p-4 bg-white/5 rounded-lg transition-colors hover:bg-white/10">
                  <span className="text-2xl text-accent-cyan" aria-hidden="true">{contact.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm text-text-secondary font-medium">{contact.label}</div>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        {...(contact.external ? externalLink : {})}
                        className="text-white hover:text-accent-cyan transition-colors font-medium break-all"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <div className="text-white font-medium">{contact.value}</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-card-dark backdrop-blur-xl border border-border-light rounded-xl p-8 shadow-2xl">
            <h2 className="flex items-center gap-3 text-2xl font-bold text-white mb-6">
              <span aria-hidden="true">🌐</span> Redes profesionales
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  {...externalLink}
                  className="flex items-center gap-3 p-4 bg-white/5 rounded-lg transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 hover:shadow-lg group"
                >
                  <span className="text-2xl text-white group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                    {social.icon}
                  </span>
                  <span className="text-white font-medium group-hover:text-accent-cyan transition-colors duration-300">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CV */}
      <section
        ref={cvRef}
        className={`py-16 px-4 transition-all duration-700 ease-out ${cvVisible ? 'animate-fade-in' : 'opacity-0 translate-y-8'}`}
      >
        <div className="max-w-4xl mx-auto bg-gradient-card-dark backdrop-blur-xl border border-border-light rounded-xl p-8 shadow-2xl">
          <div className="flex items-start gap-6 mb-8">
            <div className="text-4xl" aria-hidden="true">📄</div>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Descarga mi CV</h2>
              <p className="text-text-secondary leading-relaxed">
                Un resumen detallado de mi experiencia, habilidades y logros. Ideal para reclutadores y posibles
                colaboradores.
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {resumeHighlights.map((item) => (
              <li key={item.label} className="flex items-center gap-3 p-4 bg-white/5 rounded-lg">
                <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                <span className="text-white font-medium">{item.label}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <a
              href={PERSONAL_INFO.resume}
              download={PERSONAL_INFO.resumeFilename}
              className="flex-1 inline-flex items-center justify-center gap-3 px-6 py-4 bg-accent-cyan text-gray-900 font-semibold rounded-xl hover:bg-accent-cyan/90 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/25"
            >
              <FiDownload aria-hidden="true" /> Descargar PDF
            </a>
            <a
              href={PERSONAL_INFO.resume}
              {...externalLink}
              className="flex-1 inline-flex items-center justify-center gap-3 px-6 py-4 border-2 border-accent-cyan text-accent-cyan font-semibold rounded-xl hover:bg-accent-cyan hover:text-gray-900 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/25"
            >
              <FiEye aria-hidden="true" /> Ver en línea
            </a>
          </div>

          <StatsGrid className="pt-8 border-t border-white/10" />
        </div>
      </section>

      {/* CTA final */}
      <section className="py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan/10 via-accent-blue/10 to-accent-purple/10" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">¿Listo para empezar tu proyecto?</h2>
          <p className="text-lg text-text-secondary leading-relaxed max-w-2xl mx-auto">
            Hagamos realidad tus ideas. Estoy a un mensaje de distancia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_CONFIG.url()}
              {...externalLink}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent-cyan text-gray-900 font-semibold rounded-xl hover:bg-accent-cyan/90 hover:-translate-y-1 transition-all duration-300"
            >
              <FaWhatsapp aria-hidden="true" /> Escríbeme por WhatsApp
            </a>
            <a
              href={PERSONAL_INFO.social.linkedin}
              {...externalLink}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-accent-blue text-accent-blue font-semibold rounded-xl hover:bg-accent-blue hover:text-gray-900 hover:-translate-y-1 transition-all duration-300"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
