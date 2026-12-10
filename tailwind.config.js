/** @type {import('tailwindcss').Config} */

// Los colores salen de variables CSS (canales RGB) definidas en globals.css,
// así el mismo nombre de clase funciona en tema claro y oscuro.
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

const areas = ['frontend', 'backend', 'data', 'ml', 'database', 'mobile', 'desktop', 'devops', 'integrations', 'game'];

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        // Misma familia que el texto: la jerarquía la dan peso y tamaño
        display: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        paper: v('paper'), // fondo de página
        surface: v('surface'), // tarjetas y paneles
        raised: v('raised'), // superficie sobre superficie
        line: v('line'), // bordes y divisores
        ink: {
          DEFAULT: v('ink'),
          soft: v('ink-soft'),
          muted: v('ink-muted'),
        },
        accent: {
          DEFAULT: v('accent'), // ultramar: enlaces y botón principal
          hover: v('accent-hover'),
          soft: v('accent-soft'),
          contrast: v('accent-contrast'), // texto sobre accent
        },
        marigold: {
          DEFAULT: v('marigold'), // destello: logros, resaltados
          soft: v('marigold-soft'),
          ink: v('marigold-ink'), // texto legible sobre marigold-soft
        },
        // Un color por área de tecnología (ver TECH_AREA_LABELS)
        area: Object.fromEntries(areas.map((a) => [a, v(`area-${a}`)])),
      },
      maxWidth: {
        page: '76rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        card: '0 1px 2px rgb(var(--shadow) / 0.06)',
        raised: '0 18px 40px -18px rgb(var(--shadow) / 0.35)',
        dialog: '0 24px 64px -16px rgb(var(--shadow) / 0.5)',
        // Brillo cian de la identidad anterior, más sutil
        glow: '0 0 0 1px rgb(var(--accent) / 0.2), 0 10px 30px -10px rgb(var(--accent) / 0.35)',
      },
      keyframes: {
        enter: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'dialog-in': {
          '0%': { opacity: '0', transform: 'translateY(12px) scale(0.985)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        'char-in': {
          '0%': { opacity: '0', transform: 'translateY(0.6em) rotate(6deg)' },
          '100%': { opacity: '1', transform: 'translateY(0) rotate(0)' },
        },
        'photo-in': {
          '0%': { opacity: '0', clipPath: 'inset(100% -40px -40px -40px)' },
          '100%': { opacity: '1', clipPath: 'inset(-40px -40px -40px -40px)' },
        },
        fade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        pulse: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.35' },
        },
      },
      animation: {
        enter: 'enter 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'dialog-in': 'dialog-in 0.22s cubic-bezier(0.2, 0.7, 0.2, 1) both',
        'char-in': 'char-in 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) both',
        // Solo opacidad y recorte: no toca transform, que lo controla el scroll
        'photo-in': 'photo-in 1.1s cubic-bezier(0.7, 0, 0.2, 1) 150ms both',
        fade: 'fade 1.2s ease-out 600ms both',
        blink: 'blink 1s step-end infinite',
        'soft-pulse': 'pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
