import React from "react";

interface RemoteLoaderProps {
  fallback?: React.ReactNode;
  errorFallback?: React.ReactNode;
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class RemoteErrorBoundary extends React.Component<
  RemoteLoaderProps,
  State
> {
  constructor(props: RemoteLoaderProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.errorFallback || (
          <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
            <p className="text-yellow-800 text-sm">
              This service is currently unavailable. Please try again later.
            </p>
          </div>
        )
      );
    }
    return this.props.children;
  }
}

export default function RemoteLoader({
  fallback,
  errorFallback,
  children,
}: RemoteLoaderProps) {
  return (
    <RemoteErrorBoundary
      fallback={fallback}
      errorFallback={errorFallback}
    >
      <React.Suspense
        fallback={
          fallback || (
            <div className="flex items-center justify-center py-12">
              <div className="text-gray-400">Loading...</div>
            </div>
          )
        }
      >
        {children}
      </React.Suspense>
    </RemoteErrorBoundary>
  );
}
