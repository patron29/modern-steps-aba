import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router-dom';
import { renderWithRouter } from '../../test/helpers';
import Navbar from '../Navbar';
import { CALENDLY_URL } from '../../config/site.js';

function Page() {
  const { pathname } = useLocation();
  return (
    <>
      <Navbar />
      <output data-testid="path">{pathname}</output>
      {pathname === '/' && (
        <>
          <section id="home" />
          <section id="team" />
          <section id="contact" />
        </>
      )}
    </>
  );
}

const toggle = () => screen.getByRole('button', { name: 'Toggle menu' });
const mobileMenu = () => document.getElementById('mobile-menu');
const scrolledTo = () => Element.prototype.scrollIntoView.mock.contexts.map((el) => el.id);
const scrollPageTo = (y) => {
  window.scrollY = y;
  fireEvent.scroll(window);
};

describe('Navbar behaviour', () => {
  beforeEach(() => Element.prototype.scrollIntoView.mockClear());
  afterEach(() => {
    window.scrollY = 0;
  });

  it('opens the mobile menu, reports it as expanded and stops the page scrolling behind it', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
    expect(mobileMenu()).toBeNull();

    await user.click(toggle());

    expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    expect(toggle()).toHaveAttribute('aria-controls', 'mobile-menu');
    expect(within(mobileMenu()).getAllByRole('link')).toHaveLength(8);
    expect(document.body.style.overflow).toBe('hidden');
  });

  it('closes the menu on a second press and lets the page scroll again', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    await user.click(toggle());
    await user.click(toggle());
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
    expect(document.body.style.overflow).toBe('unset');
    await waitFor(() => expect(mobileMenu()).toBeNull());
  });

  it('works from the keyboard: Enter opens, other keys do nothing, Escape closes', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    toggle().focus();
    await user.keyboard('{Enter}');
    expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('a');
    expect(toggle()).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard('{Escape}');
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
  });

  it('gives the page its scrolling back when it is removed with the menu open', async () => {
    const user = userEvent.setup();
    const { unmount } = renderWithRouter(<Page />);
    await user.click(toggle());
    unmount();
    expect(document.body.style.overflow).toBe('unset');
  });

  it('scrolls to a section on the homepage without leaving it', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    await user.click(screen.getByRole('link', { name: 'Team' }));
    expect(scrolledTo()).toEqual(['team']);
    expect(screen.getByTestId('path')).toHaveTextContent(/^\/$/);
  });

  it('closes the mobile menu after a section is chosen', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    await user.click(toggle());
    await user.click(within(mobileMenu()).getByRole('link', { name: 'Contact' }));
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
    expect(scrolledTo()).toEqual(['contact']);
  });

  it('closes the mobile menu after the booking link is used, which opens a new tab', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    await user.click(toggle());
    const book = within(mobileMenu()).getByRole('link', { name: 'Book a Consultation' });
    expect(book).toHaveAttribute('href', CALENDLY_URL);
    expect(book).toHaveAttribute('target', '_blank');
    expect(book).toHaveAttribute('rel', expect.stringContaining('noopener'));
    await user.click(book);
    expect(toggle()).toHaveAttribute('aria-expanded', 'false');
  });

  it('goes home first from another page, then scrolls to the section', () => {
    vi.useFakeTimers();
    try {
      renderWithRouter(<Page />, { route: '/privacy-policy' });
      fireEvent.click(screen.getByRole('link', { name: 'Team' }));
      expect(screen.getByTestId('path')).toHaveTextContent(/^\/$/);
      expect(scrolledTo()).toEqual([]);
      act(() => vi.advanceTimersByTime(100));
      expect(scrolledTo()).toEqual(['team']);
    } finally {
      vi.useRealTimers();
    }
  });

  it('returns to the top of the homepage from the logo', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page />);
    await user.click(screen.getByRole('link', { name: 'Modern Steps ABA' }));
    expect(scrolledTo()).toEqual(['home']);
  });

  it('is see-through only at the top of the homepage', () => {
    renderWithRouter(<Page />);
    const nav = screen.getByRole('navigation');
    expect(nav.style.backgroundColor).toBe('transparent');
    scrollPageTo(50);
    expect(nav.style.backgroundColor).toBe('transparent');
    scrollPageTo(51);
    expect(nav.style.backgroundColor).toBe('rgb(255, 255, 255)');
    scrollPageTo(0);
    expect(nav.style.backgroundColor).toBe('transparent');
  });

  it('is solid on every other page, where white text would be unreadable', () => {
    renderWithRouter(<Page />, { route: '/resources' });
    expect(screen.getByRole('navigation').style.backgroundColor).toBe('rgb(255, 255, 255)');
  });
});
