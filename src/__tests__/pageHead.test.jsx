import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { renderWithRouter } from '../test/helpers';
import { AppRoutes } from '../App';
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

  it('prerenders the whole homepage visible, with nothing waiting for a scroll', () => {
    const root = serverDocument();
    expect(root.querySelectorAll('section').length).toBeGreaterThan(10);
    const hidden = [...root.querySelectorAll('[style]')].filter((el) =>
      /opacity:0(;|$)|visibility:hidden|display:none|translate|scale\(0\)/.test(el.getAttribute('style'))
    );
    expect(hidden).toEqual([]);
  });
});
