import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { renderWithRouter } from '../test/helpers';
import App, { AppRoutes } from '../App';
import { PAGE_HEAD } from '../data/pageHead.js';

describe('page titles and descriptions', () => {
  let meta;
  beforeEach(() => {
    document.title = '';
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.append(meta);
  });
  afterEach(() => meta.remove());

  it.each(Object.entries(PAGE_HEAD))(
    '%s shows in the browser what was prerendered',
    (path, { title, description }) => {
      renderWithRouter(<AppRoutes />, { route: path });
      expect(document.title).toBe(title);
      expect(meta.content).toBe(description);
    }
  );
});

describe('first paint', () => {
  const serverDocument = () => {
    const root = document.createElement('div');
    root.innerHTML = renderToString(
      <StaticRouter location="/">
        <AppRoutes />
      </StaticRouter>
    );
    return root;
  };

  it('prerenders the hero, navbar and contact button visible', () => {
    const root = serverDocument();
    const parts = [
      ...root.querySelectorAll('#home, #home *, nav, a[aria-label="Contact us"]'),
    ];
    expect(parts.length).toBeGreaterThan(20);
    const hidden = parts.filter((el) =>
      /opacity:0(;|$)|translateY\(-100|scale\(0\)/.test(el.getAttribute('style') ?? '')
    );
    expect(hidden).toEqual([]);
  });

  it('marks the page hydrated once React runs', () => {
    document.documentElement.classList.remove('hydrated');
    render(<App />);
    expect(document.documentElement).toHaveClass('hydrated');
  });
});
