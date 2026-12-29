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
        <section className="flex min-h-svh items-center bg-cream py-16">
          <div className="container-custom">
            <h1>Something went wrong</h1>
            <p className="lead mt-5 mb-8 max-w-2xl text-muted">
              We&apos;re sorry - this page didn&apos;t load properly. Please try again, or call us and we&apos;ll help right away.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={PHONE_HREF} className="btn-primary">
                Call us: {PHONE_DISPLAY}
              </a>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-outline cursor-pointer text-primary"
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
