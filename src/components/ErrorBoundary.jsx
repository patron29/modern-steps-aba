import { Component } from 'react';
import { PHONE_DISPLAY, PHONE_HREF } from '../config/site.js';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="min-h-screen flex items-center justify-center bg-cream px-4 py-16">
          <div className="max-w-xl text-center">
            <h1 className="mb-4">Something went wrong</h1>
            <p className="mb-6">
              We&apos;re sorry - this page didn&apos;t load properly. Please try again, or call us and we&apos;ll help right away.
            </p>
            <a
              href={PHONE_HREF}
              className="btn-primary mb-4"
            >
              Call us: {PHONE_DISPLAY}
            </a>
            <div>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-outline text-primary"
              >
                Reload page
              </button>
            </div>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
