/**
 * Página de certificaciones con vista previa interactiva, lightbox y descarga en PDF
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  FiAward,
  FiCalendar,
  FiCheck,
  FiClock,
  FiCopy,
  FiDownload,
  FiExternalLink,
  FiMaximize2,
  FiX,
} from 'react-icons/fi';
import { useSeo } from '../../hooks';
import { CERTIFICATIONS } from '../../constants';
import { Certification } from '../../types';
import { dateSortKey, formatDate } from '../../utils';
import PageHeader from '../../components/UI/PageHeader';

const sortedCertifications = [...CERTIFICATIONS].sort(
  (a, b) => dateSortKey(b.issuedDate) - dateSortKey(a.issuedDate),
);

const totalHours = sortedCertifications.reduce((sum, cert) => sum + (cert.hours ?? 0), 0);

const DESK_BACKGROUNDS = ['bg-raised'] as const;

interface CertificationLightboxProps {
  certification: Certification | null;
  onClose: () => void;
}

const CertificationLightbox: React.FC<CertificationLightboxProps> = ({ certification, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !certification) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', ''); // jsdom no implementa showModal
    }
    dialog.scrollTop = 0;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [certification]);

  if (!certification) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      onKeyDown={(event) => {
        if (event.key === 'Escape') onClose();
      }}
      aria-labelledby="certification-lightbox-title"
      className="m-auto max-h-[92vh] w-[min(56rem,calc(100vw-1.5rem))] overflow-y-auto rounded-3xl border border-line bg-surface p-0 text-ink shadow-dialog animate-dialog-in"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
            <FiAward className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>{certification.issuer}</span>
          </p>
          <h2
            id="certification-lightbox-title"
            className="mt-1 font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl"
          >
            {certification.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar vista previa"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-raised text-ink transition-colors hover:bg-line"
        >
          <FiX className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      <div className="bg-raised/60 p-4 sm:p-6">
        <img
          src={certification.image}
          alt={`Vista previa del certificado ${certification.title}`}
          className="mx-auto max-h-[65vh] w-auto rounded-xl bg-surface shadow-raised ring-1 ring-black/5"
        />
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-soft">
          <span className="inline-flex items-center gap-1.5">
            <FiCalendar className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
            <time dateTime={certification.issuedDate}>{formatDate(certification.issuedDate, 'day')}</time>
          </span>
          {certification.hours && (
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              <FiClock className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
              <span>{certification.hours} horas</span>
            </span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <a
            href={certification.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            aria-label={`Ver certificado ${certification.title}`}
          >
            <FiExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            Ver certificado
          </a>
          <a
            href={certification.pdfUrl}
            download={certification.pdfFilename}
            className="btn-ghost"
            aria-label={`Descargar certificado ${certification.title}`}
          >
            <FiDownload className="h-4 w-4 shrink-0" aria-hidden="true" />
            Descargar
          </a>
        </div>
      </footer>
    </dialog>
  );
};

const Certifications: React.FC = () => {
  useSeo('/certifications');

  const [activeCertification, setActiveCertification] = useState<Certification | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyCredential = async (certId: string, credentialId: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return;
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(certId);
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
      copyTimeoutRef.current = window.setTimeout(() => {
        setCopiedId((current) => (current === certId ? null : current));
        copyTimeoutRef.current = null;
      }, 2000);
    } catch {
      // El portapapeles puede no estar disponible o no tener permiso
    }
  };

  return (
    <div>
      <PageHeader
        title="Certificaciones"
        description="Cursos que terminé con certificado. Mira la vista previa, ábrelo completo o descárgalo en PDF."
        aside={
          <div className="flex flex-col md:items-end md:text-right">
            <div className="flex items-baseline gap-2.5">
              <span className="text-4xl font-extrabold leading-none tracking-tight text-accent tabular-nums">
                {sortedCertifications.length}
              </span>
              <span className="text-sm font-medium text-ink-muted">certificados</span>
            </div>
            {totalHours > 0 && (
              <p className="mt-1.5 text-sm font-medium text-ink-soft tabular-nums">
                {totalHours} horas certificadas
              </p>
            )}
          </div>
        }
      />

      <section className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-label="Certificados">
        {sortedCertifications.map((certification, index) => {
          const deskBg = DESK_BACKGROUNDS[index % DESK_BACKGROUNDS.length];
          const tiltClass = index % 2 === 0 ? '-rotate-1' : 'rotate-1';
          const isCopied = copiedId === certification.id;

          return (
            <div
              key={certification.id}
              data-reveal=""
              style={{ '--delay': `${index * 80}ms` } as React.CSSProperties}
              className="flex"
            >
              <article className="card group flex h-full w-full flex-col p-3 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-raised sm:p-3.5">
                <button
                  type="button"
                  onClick={() => setActiveCertification(certification)}
                  aria-label={`Ver vista previa de ${certification.title}`}
                  className={`relative block w-full overflow-hidden rounded-2xl p-5 text-left ${deskBg}`}
                >
                  <img
                    src={certification.image}
                    alt=""
                    loading="lazy"
                    className={`aspect-[16/10] w-full rounded-md object-cover shadow-raised ring-1 ring-black/5 transition-transform duration-500 ${tiltClass} group-hover:rotate-0 group-hover:scale-[1.03]`}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-3 right-3 grid h-8 w-8 place-items-center rounded-full bg-surface/90 text-ink opacity-0 shadow-card transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
                  >
                    <FiMaximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col px-2 pb-2 pt-4 sm:px-2.5 sm:pb-2.5">
                  <p className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                    <FiAward className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{certification.issuer}</span>
                  </p>

                  <h2 className="mt-1.5 font-display text-lg font-bold leading-snug tracking-tight text-ink">
                    {certification.title}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-soft">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
                      <time dateTime={certification.issuedDate}>{formatDate(certification.issuedDate, 'day')}</time>
                    </span>
                    {certification.hours && (
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <FiClock className="h-3.5 w-3.5 shrink-0 text-ink-muted" aria-hidden="true" />
                        <span>{certification.hours} horas</span>
                      </span>
                    )}
                  </div>

                  {certification.credentialId && (
                    <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl bg-raised px-3 py-2">
                      <div className="min-w-0">
                        <span className="block text-[11px] leading-tight text-ink-muted">ID de credencial</span>
                        <span className="block truncate font-mono text-xs font-medium text-ink tabular-nums">
                          {certification.credentialId}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyCredential(certification.id, certification.credentialId!)}
                        aria-label="Copiar ID de credencial"
                        title={isCopied ? 'Copiado' : 'Copiar ID de credencial'}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-surface hover:text-ink"
                      >
                        {isCopied ? (
                          <FiCheck className="h-4 w-4 text-area-database" aria-hidden="true" />
                        ) : (
                          <FiCopy className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}

                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Temas">
                    {certification.skills.map((skill) => (
                      <li key={skill} className="chip">
                        {skill}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                    <a
                      href={certification.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex-1 sm:flex-initial"
                      aria-label={`Ver certificado ${certification.title}`}
                    >
                      <FiExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Ver certificado
                    </a>
                    <a
                      href={certification.pdfUrl}
                      download={certification.pdfFilename}
                      className="btn-ghost"
                      aria-label={`Descargar certificado ${certification.title}`}
                    >
                      <FiDownload className="h-4 w-4 shrink-0" aria-hidden="true" />
                      Descargar
                    </a>
                  </div>
                </div>
              </article>
            </div>
          );
        })}
      </section>

      <CertificationLightbox
        certification={activeCertification}
        onClose={() => setActiveCertification(null)}
      />
    </div>
  );
};

export default Certifications;
