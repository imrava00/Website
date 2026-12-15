import { Component, Fragment, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  resetKey?: string | number;
  title?: string;
  description?: string;
  retryLabel?: string;
  showReloadPage?: boolean;
  compact?: boolean;
  className?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
  attempt: number;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
    attempt: 0,
  };

  public static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      message:
        error.message ||
        'An unexpected error occurred while rendering this section.',
    };
  }

  public componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (
      this.state.hasError &&
      this.props.resetKey !== undefined &&
      this.props.resetKey !== prevProps.resetKey
    ) {
      this.setState((prev) => ({
        hasError: false,
        message: '',
        attempt: prev.attempt + 1,
      }));
    }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  private handleReset = () => {
    this.props.onReset?.();
    this.setState((prev) => ({
      hasError: false,
      message: '',
      attempt: prev.attempt + 1,
    }));
  };

  public render() {
    if (this.state.hasError) {
      const {
        title = 'Something went wrong',
        description,
        retryLabel = 'Try Again',
        showReloadPage = true,
        compact = false,
        className = '',
      } = this.props;

      return (
        <div
          className={
            compact
              ? `rounded-xl border border-rose-200 bg-white p-6 dark:border-rose-900/70 dark:bg-slate-900 ${className}`
              : `mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 ${className}`
          }
        >
          <div
            className={
              compact
                ? ''
                : 'rounded-xl border border-rose-200 bg-white p-6 dark:border-rose-800 dark:bg-slate-900'
            }
          >
            <h2 className="font-serif text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-100">
              {title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {description || this.state.message}
            </p>
            {description && this.state.message && (
              <p className="mt-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                {this.state.message}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {retryLabel}
              </button>
              {showReloadPage && (
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Reload Page
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    return <Fragment key={this.state.attempt}>{this.props.children}</Fragment>;
  }
}

interface Viewer3DErrorBoundaryProps {
  children: ReactNode;
  viewerName?: string;
  resetKey?: string | number;
  className?: string;
}

export function Viewer3DErrorBoundary({
  children,
  viewerName = '3D WebGL simulation',
  resetKey,
  className = '',
}: Viewer3DErrorBoundaryProps) {
  return (
    <ErrorBoundary
      compact
      resetKey={resetKey}
      title="3D WebGL Viewport Interrupted"
      description={`The ${viewerName} encountered a WebGL context loss or rendering error. The surrounding controls and calculations remain active.`}
      retryLabel="Reload 3D Viewer"
      showReloadPage={false}
      className={className}
    >
      {children}
    </ErrorBoundary>
  );
}
