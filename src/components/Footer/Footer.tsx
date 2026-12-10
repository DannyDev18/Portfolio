/**
 * Pie de página: disponibilidad, navegación y enlaces de contacto
 */

import React from 'react';
import { Link } from 'react-router';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FiArrowUp, FiMail } from 'react-icons/fi';
import { NAVIGATION_ITEMS, PERSONAL_INFO, WHATSAPP_CONFIG } from '../../constants';

const Footer: React.FC = () => {
  const links = [
    { name: 'GitHub', url: PERSONAL_INFO.social.github, icon: FaGithub },
    { name: 'LinkedIn', url: PERSONAL_INFO.social.linkedin, icon: FaLinkedin },
    { name: 'WhatsApp', url: WHATSAPP_CONFIG.url(), icon: FaWhatsapp },
    ...(PERSONAL_INFO.email ? [{ name: 'Correo', url: `mailto:${PERSONAL_INFO.email}`, icon: FiMail }] : []),
  ];

  return (
    <footer className="mt-28 border-t border-line bg-surface">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold">{PERSONAL_INFO.name}</p>
          <p className="mt-2 max-w-sm text-sm text-ink-soft">
            {PERSONAL_INFO.title} en {PERSONAL_INFO.location}. Abierto a empleo y a proyectos freelance.
          </p>
          <Link to="/contact" className="link mt-4 inline-block text-sm">
            Ir a contacto
          </Link>
        </div>

        <nav aria-label="Secciones">
          <p className="text-sm font-medium text-ink-muted">Secciones</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.id}>
                <Link to={item.path} className="text-ink-soft hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-medium text-ink-muted">En línea</p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {links.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  {...(url.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex items-center gap-2 text-ink-soft hover:text-ink"
                >
                  <Icon aria-hidden="true" /> {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page flex items-center justify-between border-t border-line py-5 text-xs text-ink-muted">
        <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}</p>
        <a href="#contenido" className="inline-flex items-center gap-1.5 hover:text-ink">
          <FiArrowUp aria-hidden="true" /> Volver arriba
        </a>
      </div>
    </footer>
  );
};

export default Footer;
