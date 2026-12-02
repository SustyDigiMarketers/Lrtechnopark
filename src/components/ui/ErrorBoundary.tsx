import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  declare state: ErrorBoundaryState;
  declare props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Unhandled runtime error in LR Techno Park UI:', error, errorInfo);
  }

  render(): React.ReactNode {
    const { hasError, error } = this.state;
    if (hasError) {
      return (
        <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] flex flex-col items-center justify-center p-6 text-center font-sans">
          <div className="max-w-md w-full bg-[var(--surface)] border border-[var(--line)] rounded-3xl p-8 shadow-2xl">
            <div className="w-14 h-14 bg-[var(--ico-bg)] border border-[var(--gold)]/30 rounded-2xl flex items-center justify-center mx-auto mb-5 text-[var(--gold2)]">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold mb-2 tracking-tight text-[var(--text)]">LR TechnoPark System Interface</h2>
            <p className="text-sm text-[var(--muted)] mb-6 font-normal">
              A temporary client-side error occurred. Please refresh to restore the interface.
            </p>
            <button
              onClick={() => {
                window.location.href = '/';
              }}
              className="lrtp-btn w-full py-3.5 px-6"
            >
              Reload Website
            </button>
            {error && (
              <p className="mt-4 text-xs font-mono text-[var(--muted)] truncate max-w-full">
                {error.message}
              </p>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
