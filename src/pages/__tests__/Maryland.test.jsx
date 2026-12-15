import { describe, it, expect } from 'vitest';
import { renderWithRouter } from '../../test/helpers';
import Maryland from '../Maryland';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF } from '../../config/site.js';

describe('Maryland', () => {
  it('sets the pre-launch document title', () => {
    renderWithRouter(<Maryland />);
    expect(document.title).toBe('ABA Therapy in Maryland — Coming Soon | Modern Steps ABA');
  });

  it('states clearly that services are not yet available in Maryland', () => {
    renderWithRouter(<Maryland />);
    expect(document.body.textContent).toContain('Services are not yet available in Maryland');
    expect(document.body.textContent).toContain('Enrollment in Progress');
    expect(document.body.textContent).toContain('Coming soon to Maryland');
    expect(document.body.textContent).toContain("We're working toward serving families in Maryland");
  });

  it('offers the Maryland interest list by phone and email', () => {
    renderWithRouter(<Maryland />);
    expect(document.body.textContent).toContain('Join the Maryland interest list');
    expect(document.body.textContent).toContain(PHONE_DISPLAY);
    expect(document.body.textContent).toContain(EMAIL);
    expect(document.querySelector(`a[href="${PHONE_HREF}"]`)).not.toBeNull();
    expect(document.querySelector(`a[href="${EMAIL_HREF}"]`)).not.toBeNull();
  });

  it('does not claim live Maryland services', () => {
    renderWithRouter(<Maryland />);
    expect(document.body.textContent).not.toContain('Now enrolling');
    expect(document.body.textContent).not.toContain('Book a free consultation');
  });

  it('links to the live Virginia service for families there', () => {
    renderWithRouter(<Maryland />);
    expect(document.querySelector('a[href="/aba-therapy-northern-virginia"]')).not.toBeNull();
    expect(document.body.textContent).toContain('We are enrolling now in Virginia with no waitlist.');
  });
});
