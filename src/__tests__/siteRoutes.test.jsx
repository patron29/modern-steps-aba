import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { cleanup } from '@testing-library/react';
import { renderWithRouter } from '../test/helpers';
import { AppRoutes } from '../App';
import { PAGE_HEAD } from '../data/pageHead.js';

const routes = Object.keys(PAGE_HEAD);
const appSource = readFileSync(join(process.cwd(), 'src/App.jsx'), 'utf-8');
const appRoutes = [...appSource.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((match) => match[1])
  .filter((path) => path.startsWith('/'));

// The section ids that exist on the homepage, so links like /#contact can be
// checked against something real.
function homepageSectionIds() {
  renderWithRouter(<AppRoutes />, { route: '/' });
  const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
  cleanup();
  return new Set(ids);
}

describe('site routes', () => {
  it('has a title and description for exactly the routes in App.jsx', () => {
    expect([...appRoutes].sort()).toEqual([...routes].sort());
  });

  it.each(routes)('%s renders one h1 and no error screen', (route) => {
    renderWithRouter(<AppRoutes />, { route });
    expect(document.querySelectorAll('h1')).toHaveLength(1);
    expect(document.body.textContent).not.toContain('Page Not Found');
    expect(document.body.textContent).not.toContain('Something went wrong');
  });

  it('sends unknown addresses to the not-found page', () => {
    renderWithRouter(<AppRoutes />, { route: '/no-such-page' });
    expect(document.body.textContent).toContain('Page Not Found');
  });
});

describe('internal links', () => {
  const sectionIds = homepageSectionIds();
  const knownRoutes = new Set(routes);

  it.each(routes)('every internal link on %s leads somewhere real', (route) => {
    renderWithRouter(<AppRoutes />, { route });
    const broken = [...document.querySelectorAll('a[href]')]
      .map((a) => a.getAttribute('href'))
      .filter((href) => href.startsWith('/') || href.startsWith('#'))
      .filter((href) => {
        const [path, hash] = href.split('#');
        if (path === '') {
          // A bare #anchor only works if the anchor is on this same page.
          return !document.getElementById(hash);
        }
        if (!knownRoutes.has(path)) return true;
        return path === '/' && hash !== undefined && !sectionIds.has(hash);
      });
    expect(broken).toEqual([]);
  });
});
