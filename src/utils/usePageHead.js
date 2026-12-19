import { useEffect } from 'react';
import { PAGE_HEAD } from '../data/pageHead.js';

// Sets the tab title and meta description for a route when it is reached by
// an in-page link. On a first visit the prerendered HTML already has them.
export function usePageHead(path) {
  useEffect(() => {
    const head = PAGE_HEAD[path];
    if (!head) return;
    document.title = head.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', head.description);
  }, [path]);
}
