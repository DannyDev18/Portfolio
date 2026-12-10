import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from './App';
import { CERTIFICATIONS, NAVIGATION_ITEMS } from './constants';

// Testing Library no consulta <head>: las etiquetas SEO se leen directamente del DOM
/* eslint-disable testing-library/no-node-access */

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>
  );

beforeAll(() => {
  window.scrollTo = jest.fn();
});

test('la navegación principal muestra los enlaces en español', async () => {
  renderAt('/');
  // Espera a que la página (cargada con React.lazy) termine de resolverse
  expect(await screen.findByRole('heading', { level: 1, name: /Daniel Moyolema/ })).toBeInTheDocument();
  const nav = screen.getByRole('navigation', { name: 'Navegación principal' });
  NAVIGATION_ITEMS.forEach((item) => {
    expect(within(nav).getByRole('link', { name: item.label })).toHaveAttribute('href', item.path);
  });
});

test('la página de certificaciones lista todos los certificados', async () => {
  renderAt('/certifications');
  expect(await screen.findByRole('heading', { level: 1, name: 'Certificaciones' })).toBeInTheDocument();
  expect(document.title).toBe('Certificaciones | Daniel Moyolema');
  expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', expect.stringMatching(/\/certifications$/));
  CERTIFICATIONS.forEach((cert) => {
    expect(screen.getByRole('heading', { level: 2, name: cert.title })).toBeInTheDocument();
  });
});

test('una ruta inexistente muestra la página 404', async () => {
  renderAt('/no-existe');
  expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument();
  expect(document.querySelector('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  expect(document.querySelector('link[rel="canonical"]')).toBeNull();
});
