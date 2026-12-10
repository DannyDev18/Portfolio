/**
 * Acceso directo a WhatsApp con un mensaje predefinido
 */

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_CONFIG } from '../../constants';

const WhatsAppButton: React.FC = () => (
  <a
    href={WHATSAPP_CONFIG.url()}
    target="_blank"
    rel="noopener noreferrer"
    title="Escríbeme por WhatsApp"
    aria-label="Escríbeme por WhatsApp"
    className="fixed bottom-5 right-5 z-30 grid h-12 w-12 place-items-center rounded-full bg-[#1FAF54] text-white shadow-raised transition-colors hover:bg-[#178F44]"
  >
    <FaWhatsapp className="h-6 w-6" aria-hidden="true" />
  </a>
);

export default WhatsAppButton;
