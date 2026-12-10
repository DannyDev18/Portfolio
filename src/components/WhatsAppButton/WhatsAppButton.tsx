/**
 * Botón flotante de WhatsApp con mensaje predefinido
 */

import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { WHATSAPP_CONFIG } from '../../constants';

const WhatsAppButton: React.FC = () => (
  <div className="fixed bottom-6 right-6 z-40 group">
    <span
      className="absolute bottom-16 right-0 bg-white text-gray-800 px-3 py-2 rounded-lg shadow-lg whitespace-nowrap font-medium pointer-events-none
                 opacity-0 translate-y-2 transition-all duration-300
                 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
      aria-hidden="true"
    >
      ¡Hablemos de tu proyecto!
      <span className="absolute -bottom-1 right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-white" />
    </span>

    <a
      href={WHATSAPP_CONFIG.url()}
      target="_blank"
      rel="noopener noreferrer"
      className="relative w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center hover:scale-110 active:scale-95"
      aria-label="Contactar por WhatsApp"
    >
      <FaWhatsapp className="w-8 h-8 text-white transition-transform duration-300 group-hover:rotate-12" aria-hidden="true" />
      <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-20" aria-hidden="true" />
    </a>
  </div>
);

export default WhatsAppButton;
