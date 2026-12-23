import { describe, it, expect } from 'vitest';
import { renderWithRouter } from '../../test/helpers';
import Dumfries from '../cities/Dumfries';
import Garrisonville from '../cities/Garrisonville';
import { PHONE_DISPLAY, PHONE_HREF } from '../../config/site.js';

describe('Dumfries', () => {
  it('sets the document title', () => {
    renderWithRouter(<Dumfries />);
    expect(document.title).toBe('ABA Therapy in Dumfries, VA | Modern Steps ABA');
  });

  it('names Dumfries and Prince William County in the copy', () => {
    renderWithRouter(<Dumfries />);
    expect(document.body.textContent).toContain('Dumfries');
    expect(document.body.textContent).toContain('Prince William County');
  });

  it('states there is no waitlist and shows the phone link', () => {
    renderWithRouter(<Dumfries />);
    expect(document.body.textContent).toContain('no waitlist');
    expect(document.body.textContent).toContain(PHONE_DISPLAY);
    expect(document.querySelector(`a[href="${PHONE_HREF}"]`)).not.toBeNull();
  });

  it('links to Garrisonville and to the in-home ABA service page', () => {
    renderWithRouter(<Dumfries />);
    expect(document.querySelector('a[href="/aba-therapy-garrisonville-va"]')).not.toBeNull();
    expect(document.querySelector('a[href="/services/in-home-aba-therapy"]')).not.toBeNull();
  });
});

describe('Garrisonville', () => {
  it('sets the document title', () => {
    renderWithRouter(<Garrisonville />);
    expect(document.title).toBe('ABA Therapy in Garrisonville, VA | Modern Steps ABA');
  });

  it('names Garrisonville and Stafford County in the copy', () => {
    renderWithRouter(<Garrisonville />);
    expect(document.body.textContent).toContain('Garrisonville');
    expect(document.body.textContent).toContain('Stafford County');
  });

  it('states there is no waitlist and shows the phone link', () => {
    renderWithRouter(<Garrisonville />);
    expect(document.body.textContent).toContain('no waitlist');
    expect(document.body.textContent).toContain(PHONE_DISPLAY);
    expect(document.querySelector(`a[href="${PHONE_HREF}"]`)).not.toBeNull();
  });

  it('links to Dumfries and to the in-home ABA service page', () => {
    renderWithRouter(<Garrisonville />);
    expect(document.querySelector('a[href="/aba-therapy-dumfries-va"]')).not.toBeNull();
    expect(document.querySelector('a[href="/services/in-home-aba-therapy"]')).not.toBeNull();
  });
});
