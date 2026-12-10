/**
 * Funciones utilitarias
 */

const MONTHS_SHORT = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MONTHS_LONG = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

/**
 * Formatea fechas "YYYY-MM" o "YYYY-MM-DD" sin pasar por `new Date()`,
 * que interpreta la cadena en UTC y en Ecuador (UTC-5) mostraría el mes/día anterior.
 */
export const formatDate = (value: string, style: 'month' | 'day' = 'month'): string => {
  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month) return value;
  if (style === 'day' && day) {
    return `${day} de ${MONTHS_LONG[month - 1]} de ${year}`;
  }
  return `${MONTHS_SHORT[month - 1]} ${year}`;
};

/** Valor numérico comparable para ordenar fechas "YYYY-MM[-DD]" */
export const dateSortKey = (value: string): number => Number(value.replace(/-/g, '').padEnd(8, '0'));

/** Retardo escalonado (en segundos) para animaciones de listas */
export const getStaggerDelay = (index: number, baseDelay = 0.1, increment = 0.1): number =>
  baseDelay + index * increment;

/** Limita la frecuencia de ejecución de una función */
export const throttle = <T extends (...args: any[]) => void>(func: T, limit: number) => {
  let inThrottle = false;
  return (...args: Parameters<T>) => {
    if (inThrottle) return;
    func(...args);
    inThrottle = true;
    setTimeout(() => {
      inThrottle = false;
    }, limit);
  };
};
