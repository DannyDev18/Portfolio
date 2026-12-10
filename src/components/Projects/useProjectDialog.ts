/**
 * Estado del panel de detalle sincronizado con la URL (?proyecto=<id>),
 * para poder compartir el enlace directo a un proyecto.
 */

import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import { PROJECTS } from '../../constants';
import { Project } from '../../types';

const PARAM = 'proyecto';

export const useProjectDialog = () => {
  const [params, setParams] = useSearchParams();
  const id = params.get(PARAM);
  const selected = PROJECTS.find((project) => project.id === id) ?? null;

  const open = useCallback(
    (project: Project) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set(PARAM, project.id);
          return next;
        },
        { preventScrollReset: true },
      ),
    [setParams],
  );

  const close = useCallback(
    () =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete(PARAM);
          return next;
        },
        { preventScrollReset: true, replace: true },
      ),
    [setParams],
  );

  return { selected, open, close };
};

export const projectLink = (projectId: string) => `/projects?${PARAM}=${projectId}`;
