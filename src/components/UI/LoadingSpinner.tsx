/**
 * Indicador de carga mientras llega una página diferida
 */

import React from 'react';

const LoadingSpinner: React.FC = () => (
  <div role="status" className="flex items-center gap-3 text-sm text-ink-muted">
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-line border-t-accent" aria-hidden="true" />
    Cargando...
  </div>
);

export default LoadingSpinner;
