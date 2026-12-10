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
      const reportUrl = PERSONAL_INFO.email
        ? `mailto:${PERSONAL_INFO.email}`
        : WHATSAPP_CONFIG.url('Hola Daniel, encontré un error en tu portafolio.');

      return (
        <div className="container-page py-20 sm:py-28">
          <p className="text-sm text-ink-muted">Error inesperado</p>
          <h1 className="mt-2 text-3xl font-semibold">Esta página no se pudo cargar</h1>
          <p className="mt-3 max-w-xl text-base text-ink-soft">
            Vuelve a intentarlo. Si sigue fallando, recarga la página o{' '}
            <a href={reportUrl} target="_blank" rel="noopener noreferrer" className="link">
              avísame del error
            </a>
            .
          </p>

          {process.env.NODE_ENV === 'development' && this.state.error && (
            <details className="mt-6 max-w-2xl rounded-lg border border-line bg-surface p-4 text-sm">
              <summary className="cursor-pointer font-medium">Detalles del error (solo en desarrollo)</summary>
              <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap text-xs text-ink-soft">
                {this.state.error.toString()}
                {this.state.errorInfo?.componentStack}
              </pre>
            </details>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            <button type="button" onClick={this.handleRetry} className="btn-primary">
              Reintentar
            </button>
            <button type="button" onClick={this.handleReload} className="btn-secondary">
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
