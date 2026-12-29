import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { render as renderRoute } from '../entry-server.jsx';
import { AppRoutes } from '../App';
import { renderWithRouter } from '../test/helpers';

describe('entry-server', () => {
  const parse = (html) => new DOMParser().parseFromString(html, 'text/html');

  it('renders the page for the address it is given', () => {
    const doc = parse(renderRoute('/aba-therapy-richmond-va'));
    expect(doc.querySelector('h1').textContent).toBe('ABA Therapy in Richmond, VA');
    expect(doc.querySelector('nav')).not.toBeNull();
    expect(doc.querySelector('footer')).not.toBeNull();
  });

  it('renders the not-found page for an unknown address', () => {
    expect(parse(renderRoute('/nope')).querySelector('h1').textContent).toBe('404');
  });
});

describe('browser entry', () => {
  let root;
  beforeEach(() => {
    vi.resetModules();
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    vi.spyOn(console, 'error').mockImplementation(() => {});
    window.history.replaceState({}, '', '/');
    root = document.createElement('div');
    root.id = 'root';
    document.body.append(root);
  });
  afterEach(() => {
    root.remove();
    vi.restoreAllMocks();
  });
  const start = () => act(() => import('../main.jsx'));

  it('renders the site into an empty page (dev server)', async () => {
    await start();
    await waitFor(() => expect(root.querySelectorAll('h1')).toHaveLength(1));
    expect(root.querySelector('nav')).not.toBeNull();
  });

  it('takes over the prerendered page without replacing it or reporting a mismatch', async () => {
    root.innerHTML = renderRoute('/');
    const h1 = root.querySelector('h1');
    await start();

    const toggle = within(root).getByRole('button', { name: 'Toggle menu' });
    await userEvent.setup().click(toggle);
    await waitFor(() => expect(toggle).toHaveAttribute('aria-expanded', 'true'));
    expect(root.querySelector('h1')).toBe(h1);
    expect(console.error).not.toHaveBeenCalled();
  });
});

describe('skip link', () => {
  it('is the first tab stop and leads to the page content', async () => {
    renderWithRouter(<AppRoutes />);
    await userEvent.setup().tab();
    const link = screen.getByRole('link', { name: 'Skip to content' });
    expect(link).toHaveFocus();
    expect(document.querySelector(link.getAttribute('href')).tagName).toBe('MAIN');
  });
});

describe('not-found page', () => {
  it('leads back to the homepage', async () => {
    renderWithRouter(<AppRoutes />, { route: '/no-such-page' });
    await userEvent.setup().click(screen.getByRole('link', { name: 'Go Home' }));
    expect(document.getElementById('home')).toBeInTheDocument();
    expect(screen.queryByText('Page Not Found')).toBeNull();
  });
});
