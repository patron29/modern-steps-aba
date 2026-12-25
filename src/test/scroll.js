// Stands in for the browser's IntersectionObserver: `scrollIntoView()` tells
// every observer that its section is now on screen.
export function trackSections() {
  const observers = new Set();
  const original = window.IntersectionObserver;
  window.IntersectionObserver = class {
    constructor(callback) {
      this.callback = callback;
      this.targets = new Set();
      observers.add(this);
    }
    observe(target) {
      this.targets.add(target);
    }
    unobserve(target) {
      this.targets.delete(target);
    }
    disconnect() {
      this.targets.clear();
    }
  };
  return {
    scrollIntoView() {
      for (const observer of observers) {
        const entries = [...observer.targets].map((target) => ({ target, isIntersecting: true }));
        if (entries.length) observer.callback(entries, observer);
      }
    },
    restore() {
      window.IntersectionObserver = original;
    },
  };
}
