/**
 * Llamada a la acción con los canales de contacto disponibles
 */

import React from 'react';
import { Link } from 'react-router';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FiCheck, FiChevronRight, FiMail } from 'react-icons/fi';
import { useScrollAnimation } from '../../../hooks';
import { PERSONAL_INFO, WHATSAPP_CONFIG } from '../../../constants';

interface ContactMethod {
  icon: React.ReactNode;
  title: string;
  description: string;
  action: string;
  href: string;
  primary?: boolean;
}

const CTASection: React.FC = () => {
  const [sectionRef, isVisible] = useScrollAnimation<HTMLElement>();

  const contactMethods: ContactMethod[] = [
    {
      icon: <FaWhatsapp size={24} />,
      title: 'WhatsApp',
      description: 'Escríbeme directamente',
      action: 'Enviar mensaje',
      href: WHATSAPP_CONFIG.url(),
      primary: true,
    },
    ...(PERSONAL_INFO.email
      ? [
          {
            icon: <FiMail size={24} />,
            title: 'Email',
            description: PERSONAL_INFO.email,
            action: 'Enviar correo',
            href: `mailto:${PERSONAL_INFO.email}`,
          },
        ]
      : []),
    {
      icon: <FaLinkedin size={24} />,
      title: 'LinkedIn',
      description: 'Conectemos profesionalmente',
      action: 'Conectar',
      href: PERSONAL_INFO.social.linkedin,
    },
    {
      icon: <FaGithub size={24} />,
      title: 'GitHub',
      description: 'Revisa mi código',
      action: 'Ver repositorios',
      href: PERSONAL_INFO.social.github,
    },
  ];

  const highlights = ['Respuesta rápida', 'Trabajo colaborativo', 'Desarrollo enfocado en la calidad'];

  return (
    <section
      ref={sectionRef}
      className={`py-20 lg:py-32 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
      id="contact-cta"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Construyamos algo increíble juntos
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              ¿Tienes una idea o un proyecto en mente? Me entusiasma colaborar con desarrolladores, diseñadores y
              emprendedores. Si quieres conversar sobre tecnología o una propuesta concreta, escríbeme.
            </p>
            <ul className="space-y-4">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3 text-text-secondary">
                  <FiCheck className="text-accent-cyan" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-accent-cyan to-blue-500 text-white font-semibold rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-glow group"
            >
              Ver datos de contacto
              <FiChevronRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactMethods.map((method, index) => (
              <a
                key={method.title}
                href={method.href}
                {...(method.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={`group block p-6 bg-bg-card backdrop-blur-xl border border-border-light rounded-2xl transition-all duration-300 hover:border-accent-cyan/50 hover:-translate-y-1 hover:shadow-glow ${method.primary ? 'ring-2 ring-accent-cyan/20' : ''} ${isVisible ? 'animate-scale-in' : 'opacity-0 scale-90'}`}
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <span
                  className={`flex items-center justify-center w-12 h-12 rounded-xl mb-4 transition-transform duration-300 group-hover:scale-110 ${
                    method.primary ? 'bg-accent-cyan text-black' : 'bg-bg-glass text-accent-cyan'
                  }`}
                >
                  {method.icon}
                </span>
                <span className="block text-lg font-semibold text-white group-hover:text-accent-cyan transition-colors duration-300">
                  {method.title}
                </span>
                <span className="block text-text-secondary text-sm mb-4 break-all">{method.description}</span>
                <span className="flex items-center gap-2 text-sm font-medium text-accent-cyan">
                  {method.action}
                  <FiChevronRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent-cyan/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
    </section>
  );
};

export default CTASection;
