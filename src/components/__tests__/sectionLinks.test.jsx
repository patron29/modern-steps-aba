import { describe, it, expect, beforeEach } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useLocation } from 'react-router-dom';
import { renderWithRouter } from '../../test/helpers';
import Footer from '../Footer';
import MobileContactButton from '../MobileContactButton';
import {
  EMAIL,
  EMAIL_HREF,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '../../config/site.js';

function Page({ children }) {
  const location = useLocation();
  return (
    <>
      <section id="home" />
      <section id="faq" />
      <section id="contact" />
      {children}
      <output data-testid="location">
        {JSON.stringify({ path: location.pathname, state: location.state })}
      </output>
    </>
  );
}

const location = () => JSON.parse(screen.getByTestId('location').textContent);
const scrolledTo = () => Element.prototype.scrollIntoView.mock.contexts.map((el) => el.id);
const footerLink = (name) =>
  within(screen.getByRole('contentinfo')).getByRole('link', { name });

beforeEach(() => Element.prototype.scrollIntoView.mockClear());

describe('Footer links', () => {
  it.each([
    ['FAQ', 'faq'],
    ['Modern Steps ABA', 'home'],
  ])('%s scrolls to its section on the homepage', async (name, id) => {
    renderWithRouter(<Page><Footer /></Page>);
    await userEvent.setup().click(footerLink(name));
    expect(scrolledTo()).toEqual([id]);
    expect(location().path).toBe('/');
  });

  it('goes to the homepage section from another page', async () => {
    renderWithRouter(<Page><Footer /></Page>, { route: '/terms-of-service' });
    await userEvent.setup().click(footerLink('FAQ'));
    expect(location()).toEqual({ path: '/', state: { scrollTo: 'faq' } });
    expect(scrolledTo()).toEqual([]);
  });

  it('opens a city page', async () => {
    renderWithRouter(<Page><Footer /></Page>);
    await userEvent.setup().click(footerLink('Dale City'));
    expect(location().path).toBe('/aba-therapy-dale-city-va');
  });

  it('shows the phone, email and social links from the site config', () => {
    renderWithRouter(<Page><Footer /></Page>);
    expect(footerLink(PHONE_DISPLAY)).toHaveAttribute('href', PHONE_HREF);
    expect(footerLink(EMAIL)).toHaveAttribute('href', EMAIL_HREF);
    expect(footerLink('Facebook')).toHaveAttribute('href', FACEBOOK_URL);
    expect(footerLink('Instagram')).toHaveAttribute('href', INSTAGRAM_URL);
  });

  it('shows the current year in the copyright line', () => {
    renderWithRouter(<Page><Footer /></Page>);
    expect(screen.getByText(/All rights reserved/)).toHaveTextContent(
      String(new Date().getFullYear())
    );
  });
});

describe('MobileContactButton', () => {
  const button = () => screen.getByRole('link', { name: 'Contact us' });

  it('scrolls to the contact section on the homepage', async () => {
    renderWithRouter(<Page><MobileContactButton /></Page>);
    await userEvent.setup().click(button());
    expect(scrolledTo()).toEqual(['contact']);
    expect(location()).toEqual({ path: '/', state: null });
  });

  it('works from the keyboard on another page', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Page><MobileContactButton /></Page>, { route: '/resources' });
    await user.tab();
    expect(button()).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(location()).toEqual({ path: '/', state: { scrollTo: 'contact' } });
  });
});
