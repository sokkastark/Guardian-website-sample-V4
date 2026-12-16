import React from 'react';
import { Link } from 'react-router-dom';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 text-center bg-guardian-bg-soft">
          <h1 className="text-2xl sm:text-3xl font-bold text-guardian-dark mb-3">
            Something went wrong loading this view
          </h1>
          <p className="text-sm text-guardian-plum max-w-md mb-6 leading-relaxed">
            An unexpected rendering issue occurred. You can reload the page or return to the homepage.
          </p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-full bg-guardian-purple text-white text-sm font-medium hover:bg-guardian-purple-light transition-colors cursor-pointer"
            >
              Reload Page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="px-5 py-2.5 rounded-full border border-guardian-border bg-white text-guardian-dark text-sm font-medium hover:bg-guardian-purple-soft transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
