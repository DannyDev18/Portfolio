/**
 * Página de contacto: mensaje rápido por WhatsApp, canales directos con copia en un clic y descarga del CV.
 */

import React, { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import {
  FiArrowUpRight,
  FiBriefcase,
  FiCheck,
  FiCopy,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiMail,
  FiMapPin,
  FiSend,
  FiTool,
} from 'react-icons/fi';
import { IconType } from 'react-icons';
import { useSeo } from '../../hooks';
import { PERSONAL_INFO, WHATSAPP_CONFIG, WHATSAPP_TEMPLATES } from '../../constants';
import PageHeader from '../../components/UI/PageHeader';

type ContactIntent = 'job' | 'project';

interface Channel {
  id: string;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  icon: IconType;
  copyValue?: string;
}

const linkedinHandle = PERSONAL_INFO.social.linkedin
  .replace(/^https?:\/\/(www\.)?linkedin\.com\//, '')
  .replace(/\/+$/, '');

const githubHandle = PERSONAL_INFO.social.github
  .replace(/^https?:\/\/(www\.)?github\.com\//, '')
  .replace(/\/+$/, '');

const hasEmail = Boolean(PERSONAL_INFO.email.trim());

const channels: Channel[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: PERSONAL_INFO.phone.replace(/^\+593(\d{2})(\d{3})(\d{4})$/, '+593 $1 $2 $3'),
    href: WHATSAPP_CONFIG.url(),
    external: true,
    icon: FaWhatsapp,
    copyValue: PERSONAL_INFO.phone,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: linkedinHandle,
    href: PERSONAL_INFO.social.linkedin,
    external: true,
    icon: FaLinkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: githubHandle,
    href: PERSONAL_INFO.social.github,
    external: true,
    icon: FaGithub,
  },
  ...(hasEmail
    ? [
        {
          id: 'email',
          label: 'Correo',
          value: PERSONAL_INFO.email,
          href: `mailto:${PERSONAL_INFO.email}`,
          icon: FiMail,
          copyValue: PERSONAL_INFO.email,
        },
      ]
    : []),
];

const INTENT_OPTIONS: { id: ContactIntent; label: string; icon: IconType; subject: string }[] = [
  { id: 'job', label: 'Vacante / Empleo', icon: FiBriefcase, subject: 'Oportunidad laboral' },
  { id: 'project', label: 'Proyecto freelance', icon: FiTool, subject: 'Consulta de proyecto' },
];

const Contact: React.FC = () => {
  useSeo('/contact');

  const [intent, setIntent] = useState<ContactIntent>('project');
  const [message, setMessage] = useState<string>(WHATSAPP_TEMPLATES.project);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleIntentChange = (next: ContactIntent) => {
    setIntent(next);
    setMessage(WHATSAPP_TEMPLATES[next]);
  };

  const handleCopy = async (id: string, value: string) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
      }, 2000);
    } catch {
      // El portapapeles puede estar bloqueado por permisos del navegador
    }
  };

  const activeIntent = INTENT_OPTIONS.find((item) => item.id === intent) ?? INTENT_OPTIONS[0];
  const trimmedMessage = message.trim() || WHATSAPP_TEMPLATES[intent];
  const whatsappHref = WHATSAPP_CONFIG.url(trimmedMessage);
  const mailtoHref = hasEmail
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(activeIntent.subject)}&body=${encodeURIComponent(trimmedMessage)}`
    : '';
  const copiedChannel = channels.find((channel) => channel.id === copiedId);

  return (
    <div>
      <PageHeader title="Contacto" description="Escríbeme directo o descarga mi CV.">
        <div className="flex flex-wrap items-center gap-3 text-sm text-ink-soft">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-medium">
            <span className="h-2 w-2 rounded-full bg-[rgb(var(--status))] animate-soft-pulse" aria-hidden="true" />
            Disponible para empleo y freelance
          </span>
          <span className="inline-flex items-center gap-1.5 text-ink-muted">
            <FiMapPin className="h-4 w-4" aria-hidden="true" />
            {PERSONAL_INFO.location} (UTC−5) · Remoto o híbrido
          </span>
        </div>
      </PageHeader>

      <section className="container-page" aria-label="Acciones de contacto">
        <span className="sr-only" aria-live="polite">
          {copiedChannel ? `${copiedChannel.label} copiado al portapapeles` : ''}
        </span>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          {/* Columna izquierda: Mensaje directo */}
          <div className="card p-6 sm:p-7" data-reveal="">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-bold tracking-tight text-ink">Enviar mensaje</h2>
              <div
                role="group"
                aria-label="Motivo de contacto"
                className="inline-flex items-center gap-1 rounded-xl border border-line bg-paper p-1"
              >
                {INTENT_OPTIONS.map(({ id, label, icon: Icon }) => {
                  const active = intent === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => handleIntentChange(id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                        active ? 'bg-accent-soft text-accent' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <label htmlFor="contact-message" className="sr-only">
              Mensaje para enviar
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Escribe tu mensaje aquí..."
              className="mt-4 w-full resize-y rounded-xl border border-line bg-paper p-4 text-sm leading-relaxed text-ink placeholder:text-ink-muted transition-colors focus:border-accent focus:outline-none"
            />

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Abrir en WhatsApp
              </a>

              {hasEmail && (
                <a href={mailtoHref} className="btn-secondary">
                  <FiSend className="h-4 w-4" aria-hidden="true" />
                  Enviar por correo
                </a>
              )}
            </div>
          </div>

          {/* Columna derecha: Canales directos + CV */}
          <div className="space-y-4" data-reveal="" style={{ '--delay': '80ms' } as React.CSSProperties}>
            <div className="card p-5 sm:p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted">
                Canales directos
              </h2>

              <ul className="mt-3 divide-y divide-line">
                {channels.map(({ id, label, value, href, external, icon: Icon, copyValue }) => {
                  const isCopied = copiedId === id;
                  return (
                    <li key={id} className="flex items-center gap-3 py-3 first:pt-1 last:pb-1">
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group flex min-w-0 flex-1 items-center gap-3.5 rounded-lg py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                      >
                        <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-raised text-lg text-ink transition-colors group-hover:bg-accent-soft group-hover:text-accent">
                          <Icon aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs text-ink-muted">{label}</span>
                          <span className="block truncate text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                            {value}
                          </span>
                        </span>
                        <FiArrowUpRight
                          className="h-4 w-4 flex-none text-ink-muted transition-[transform,color] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>

                      {copyValue && (
                        <button
                          type="button"
                          onClick={() => void handleCopy(id, copyValue)}
                          aria-label={`Copiar ${label}`}
                          title={isCopied ? 'Copiado' : `Copiar ${label}`}
                          className="grid h-9 w-9 flex-none place-items-center rounded-lg border border-line bg-paper text-ink-soft transition-colors hover:border-accent/50 hover:text-accent"
                        >
                          {isCopied ? (
                            <FiCheck className="h-4 w-4 text-area-database" aria-hidden="true" />
                          ) : (
                            <FiCopy className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* CV compacto */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-accent/30 bg-surface p-5">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                  <FiFileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-ink">Currículum (PDF)</h2>
                  <p className="text-xs text-ink-muted">Resumen en una página</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={PERSONAL_INFO.resume}
                  download={PERSONAL_INFO.resumeFilename}
                  className="btn-primary px-4 py-2 text-xs sm:text-sm"
                >
                  <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
                  Descargar
                </a>
                <a
                  href={PERSONAL_INFO.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Abrir CV en nueva pestaña"
                  title="Abrir en nueva pestaña"
                  className="btn-secondary px-3 py-2 text-xs sm:text-sm"
                >
                  <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
