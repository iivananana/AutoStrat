import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    let parsedDetails: { error?: string; operationType?: string; path?: string } | null = null;
    try {
      parsedDetails = JSON.parse(this.state.message);
    } catch {
      parsedDetails = null;
    }

    return (
      <div className="min-h-screen bg-[#080809] text-[#F5F5F7] flex items-center justify-center p-6">
        <div className="max-w-lg w-full bg-[#101012] border border-[#252528] rounded-sm p-6 space-y-4">
          <div className="flex items-center gap-3 text-[#E5A93C]">
            <AlertTriangle className="w-5 h-5 shrink-0" strokeWidth={1.5} />
            <h1 className="font-display text-lg font-semibold text-[#F5F5F7]">
              Application Recovery Required
            </h1>
          </div>
          <p className="text-sm text-[#A1A1AA] leading-relaxed">
            {parsedDetails?.error
              ? `${parsedDetails.error} (${parsedDetails.operationType ?? 'operation'} on ${parsedDetails.path ?? 'resource'})`
              : this.state.message}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#E5A93C] text-[#080809] rounded-sm hover:bg-[#F0BC52] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Reload Workspace</span>
          </button>
        </div>
      </div>
    );
  }
}
