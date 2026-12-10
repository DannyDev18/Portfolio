/**
 * Página 404 para rutas inexistentes
 */

import React from 'react';
import { Link, useNavigate } from 'react-router';
import { FiArrowLeft } from 'react-icons/fi';
import { useSeo } from '../../hooks';
import { NAVIGATION_ITEMS } from '../../constants';

const NotFound: React.FC = () => {
  useSeo();
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="container-page py-20 sm:py-28">
      <p className="font-display text-[clamp(6rem,22vw,14rem)] font-extrabold leading-none tracking-tighter text-accent" aria-hidden="true">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">Página no encontrada</h1>
      <p className="mt-3 max-w-xl text-base text-ink-soft">
        Esta dirección no existe o cambió. Vuelve atrás o elige una de estas secciones.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" onClick={handleGoBack} className="btn-secondary">
          <FiArrowLeft aria-hidden="true" /> Volver
        </button>
        <Link to="/" className="btn-primary">
          Ir al inicio
        </Link>
      </div>

      <nav className="mt-10" aria-label="Secciones del sitio">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {NAVIGATION_ITEMS.filter((item) => item.path !== '/').map((item) => (
            <li key={item.id}>
              <Link to={item.path} className="link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};

export default NotFound;
