import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from './App';
import { CERTIFICATIONS, HACKATHONS, NAVIGATION_ITEMS, PROJECTS, TECH_AREA_BY_NAME } from './constants';
import { groupTechnologies } from './components/UI/TechStack';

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

test('la página de hackatones lista cada concurso con su proyecto', async () => {
  renderAt('/hackathons');
  expect(await screen.findByRole('heading', { level: 1, name: /Hackatones/ })).toBeInTheDocument();
  expect(document.title).toBe('Hackatones | Daniel Moyolema');
  HACKATHONS.forEach((hackathon) => {
    expect(screen.getByRole('heading', { level: 2, name: hackathon.project.title })).toBeInTheDocument();
  });
});

test('las tecnologías se agrupan por área y las desconocidas van a "Otras"', () => {
  const groups = groupTechnologies(['React', 'FastAPI', 'LightGBM', 'ETL', 'PostgreSQL', 'TecnologiaInventada']);
  expect(groups.map((group) => group.label)).toEqual([
    'Frontend',
    'Backend',
    'Datos y BI',
    'IA y Machine Learning',
    'Bases de datos',
    'Otras',
  ]);
});

test('todas las tecnologías de proyectos y hackatones tienen un área asignada', () => {
  const all = [...PROJECTS.flatMap((p) => p.technologies), ...HACKATHONS.flatMap((h) => h.project.technologies)];
  const sinArea = all.filter((tech) => !TECH_AREA_BY_NAME.has(tech.toLowerCase()));
  expect(sinArea).toEqual([]);
});

test('el enlace directo a un proyecto abre su panel de detalle con el rol', async () => {
  const project = PROJECTS.find((item) => item.role)!;
  renderAt(`/projects?proyecto=${project.id}`);
  const dialog = await screen.findByRole('dialog', { name: project.title }, { timeout: 3000 });
  expect(within(dialog).getByText(project.role!)).toBeInTheDocument();
});

test('no quedan proyectos eliminados ni datos de prueba', () => {
  expect(PROJECTS.some((project) => /football/i.test(project.id))).toBe(false);
  expect(PROJECTS.find((project) => project.id === 'ai-virtual-fitting')?.liveUrl).toBe('https://vestidor.dannydevec.me/');
});
