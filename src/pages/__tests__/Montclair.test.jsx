import { describe, it, expect } from 'vitest';
import { renderWithRouter } from '../../test/helpers';
import Montclair from '../cities/Montclair';
import { PHONE_DISPLAY } from '../../config/site.js';

describe('Montclair', () => {
  it('sets the document title', () => {
    renderWithRouter(<Montclair />);
    expect(document.title).toBe('ABA Therapy in Montclair, VA | Modern Steps ABA');
  });

  it('shows the page heading, phone number and nearby city links', () => {
    renderWithRouter(<Montclair />);
    expect(document.querySelector('h1')?.textContent).toBe('ABA Therapy in Montclair, VA');
    expect(document.body.textContent).toContain(PHONE_DISPLAY);
    expect(document.querySelector('a[href="/aba-therapy-woodbridge-va"]')).not.toBeNull();
    expect(document.querySelector('a[href="/aba-therapy-dumfries-va"]')).not.toBeNull();
  });
});
