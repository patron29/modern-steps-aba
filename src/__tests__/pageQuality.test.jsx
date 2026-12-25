import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { screen, within } from '@testing-library/react';
import { renderWithRouter } from '../test/helpers';
import { AppRoutes } from '../App';
import { PAGE_HEAD } from '../data/pageHead.js';
import * as site from '../config/site.js';
import { cityName, cityRoutes } from '../../scripts/structured-data.mjs';

const routes = Object.keys(PAGE_HEAD);
const read = (file) => readFileSync(join(process.cwd(), file), 'utf-8');
const all = (selector) => [...document.querySelectorAll(selector)];

describe.each(routes)('%s', (route) => {
  it('gives every link, button and picture a name for screen readers', () => {
    renderWithRouter(<AppRoutes />, { route });
    const unnamed = all('a, button').filter(
      (el) =>
        !el.getAttribute('aria-label') &&
        !el.textContent.trim() &&
        !el.querySelector('img[alt]:not([alt=""])')
    );
    expect(unnamed.map((el) => el.outerHTML)).toEqual([]);
    expect(all('img:not([alt]), img[alt=""]').map((el) => el.outerHTML)).toEqual([]);
  });

  it('points every picture at a file that exists', () => {
    renderWithRouter(<AppRoutes />, { route });
    const missing = all('img')
      .map((img) => img.getAttribute('src'))
      .filter((src) => !existsSync(join(process.cwd(), 'public', src)));
    expect(missing).toEqual([]);
  });

  it('opens other sites over HTTPS, in a new tab that cannot reach back', () => {
    renderWithRouter(<AppRoutes />, { route });
    const external = all('a[href]').filter((a) => /^[a-z]+:\/\//i.test(a.getAttribute('href')));
    expect(external.length).toBeGreaterThan(0);
    const unsafe = external.filter(
      (a) =>
        !a.getAttribute('href').startsWith('https://') ||
        a.target !== '_blank' ||
        !a.relList.contains('noopener')
    );
    expect(unsafe.map((a) => a.outerHTML)).toEqual([]);
  });

  it('collects nothing on the site itself', () => {
    renderWithRouter(<AppRoutes />, { route });
    expect(all('form, input, textarea, select')).toEqual([]);
  });
});

describe('Virginia city pages', () => {
  it.each(cityRoutes(PAGE_HEAD))('%s is about its own city', (route) => {
    const city = cityName(PAGE_HEAD[route].title);
    renderWithRouter(<AppRoutes />, { route });
    const main = within(screen.getByRole('main'));
    expect(main.getByRole('heading', { level: 1 })).toHaveTextContent(`ABA Therapy in ${city}, VA`);
    expect(main.getByRole('heading', { name: 'Common Questions' })).toBeInTheDocument();
    expect(document.title).toContain(city);
    const links = main.getAllByRole('link').map((a) => a.getAttribute('href'));
    expect(links).not.toContain(route);
    expect(links).toContain(site.PHONE_HREF);
  });
});

describe('business facts', () => {
  const digits = (text) => text.replace(/\D/g, '').slice(-10);
  const html = read('index.html');
  const business = JSON.parse(
    html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]
  )['@graph'][0];

  it('writes one phone number in every format', () => {
    expect(site.PHONE_HREF).toBe(`tel:${digits(site.PHONE_DISPLAY)}`);
    expect(digits(site.PHONE_SCHEMA)).toBe(digits(site.PHONE_DISPLAY));
  });

  it('matches the structured data in index.html', () => {
    expect(business).toMatchObject({
      telephone: site.PHONE_SCHEMA,
      email: site.EMAIL,
      url: `${site.SITE_URL}/`,
      sameAs: [site.FACEBOOK_URL, site.INSTAGRAM_URL],
    });
  });

  it('matches the static not-found page', () => {
    const page = read('public/404.html');
    expect(page).toContain(`<a href="${site.PHONE_HREF}">${site.PHONE_DISPLAY}</a>`);
    const links = [...page.matchAll(/href="https:\/\/modernstepsaba\.com([^"]*)"/g)].map((m) => m[1]);
    expect(links).toHaveLength(3);
    links.forEach((path) => expect(routes).toContain(path));
  });
});
