/**
 * Error Boundary: captura errores de render y muestra una UI de respaldo
 * en lugar de dejar la aplicación en blanco.
 */

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { PERSONAL_INFO, WHATSAPP_CONFIG } from '../../constants';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  /**
   * Static method called when an error occurs
   * Updates state to render fallback UI
   */
  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
      errorInfo: null
    };
  }

  /**
   * Called when an error is caught
   * Used for error logging and reporting
   */
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.setState({
      error,
      errorInfo
    });

    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by ErrorBoundary:', error);
      console.error('Error info:', errorInfo);
    }

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  /**
   * Resets the error boundary state
   * Allows users to retry after an error
   */
  private handleRetry = (): void => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null
    });
  };

  /**
   * Reloads the entire page
   * Last resort for error recovery
   */
  private handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      // Custom fallback UI provided
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-black bg-gradient-dark p-4">
          <div className="max-w-md w-full bg-gradient-card-dark backdrop-blur-xl border border-border-light rounded-xl p-8 text-center shadow-2xl">
            <div className="mb-6 flex justify-center">
              <svg 
                width="64" 
                height="64" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor"
                className="text-red-500"
              >
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              ¡Ups! Algo salió mal
            </h2>
            
            <p className="text-text-secondary leading-relaxed mb-6">
              Lo sentimos, ocurrió un error inesperado al cargar esta página.
            </p>

            {/* Show error details in development */}
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="text-left mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                <summary className="cursor-pointer text-red-400 font-medium mb-2">Detalles del error (desarrollo)</summary>
                <pre className="text-xs text-red-300 whitespace-pre-wrap overflow-auto max-h-32">
                  {this.state.error.toString()}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}

            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button 
                onClick={this.handleRetry}
                className="flex-1 px-6 py-3 bg-accent-cyan text-gray-900 font-semibold rounded-xl hover:bg-accent-cyan/90 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/25"
                type="button"
              >
                Reintentar
              </button>
              
              <button 
                onClick={this.handleReload}
                className="flex-1 px-6 py-3 bg-transparent border-2 border-accent-cyan text-accent-cyan font-semibold rounded-xl hover:bg-accent-cyan hover:text-gray-900 transform hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-accent-cyan/25"
                type="button"
              >
                Recargar página
              </button>
            </div>

            <p className="text-sm text-text-secondary">
              Si el problema persiste,{' '}
              <a
                href={PERSONAL_INFO.email ? `mailto:${PERSONAL_INFO.email}` : WHATSAPP_CONFIG.url('Hola Daniel, encontré un error en tu portafolio.')}
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-cyan hover:text-accent-cyan/80 transition-colors underline"
              >
                avísame
              </a>
              {' '}o intenta actualizar el navegador.
            </p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
