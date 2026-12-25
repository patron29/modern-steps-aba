import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { PAGE_HEAD } from '../data/pageHead.js';
import { areaServed, cityName, cityRoutes, routeNodes } from '../../scripts/structured-data.mjs';

const root = process.cwd();
const read = (file) => readFileSync(join(root, file), 'utf-8');
const siteUrl = 'https://modernstepsaba.com';
const routes = Object.keys(PAGE_HEAD);

describe('page titles and descriptions', () => {
  it('gives every page its own title and description', () => {
    const titles = routes.map((r) => PAGE_HEAD[r].title);
    const descriptions = routes.map((r) => PAGE_HEAD[r].description);
    expect(new Set(titles).size).toBe(routes.length);
    expect(new Set(descriptions).size).toBe(routes.length);
  });

  it.each(routes)('%s has a title that fits in search results and names the brand', (route) => {
    const { title, description } = PAGE_HEAD[route];
    expect(title.length).toBeLessThanOrEqual(70);
    expect(title).toContain('Modern Steps ABA');
    expect(description.length).toBeGreaterThan(50);
    expect(description.length).toBeLessThanOrEqual(230);
    // A double quote would break the meta tag that prerender.mjs writes.
    expect(title + description).not.toContain('"');
  });
});

describe('vercel.json', () => {
  const config = JSON.parse(read('vercel.json'));

  it('redirects trailing-slash addresses so each page has one URL', () => {
    expect(config.trailingSlash).toBe(false);
  });

  it('has no catch-all rewrite that would turn missing pages into the homepage', () => {
    expect(config.rewrites).toBeUndefined();
    expect(config.routes).toBeUndefined();
  });

  it('keeps the security headers on every path', () => {
    const all = config.headers.find((h) => h.source === '/(.*)');
    const keys = all.headers.map((h) => h.key);
    expect(keys).toEqual(
      expect.arrayContaining([
        'X-Content-Type-Options',
        'X-Frame-Options',
        'Strict-Transport-Security',
        'Referrer-Policy',
        'Permissions-Policy',
      ])
    );
  });
});

describe('response header values', () => {
  const config = JSON.parse(read('vercel.json'));
  const headers = Object.fromEntries(
    config.headers.find((h) => h.source === '/(.*)').headers.map((h) => [h.key, h.value])
  );

  it('refuses framing, content sniffing and device access', () => {
    expect(headers['X-Frame-Options']).toBe('DENY');
    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    for (const device of ['camera', 'microphone', 'geolocation']) {
      expect(headers['Permissions-Policy']).toContain(`${device}=()`);
    }
  });

  it('keeps full page addresses from leaking to other sites', () => {
    expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
  });

  it('enforces HTTPS for at least a year, subdomains included', () => {
    const age = Number(headers['Strict-Transport-Security'].match(/max-age=(\d+)/)[1]);
    expect(age).toBeGreaterThanOrEqual(31536000);
    expect(headers['Strict-Transport-Security']).toContain('includeSubDomains');
  });

  it('sets a content security policy for base, forms, frames and plugins', () => {
    const policy = headers['Content-Security-Policy'].split(';').map((part) => part.trim());
    expect(policy).toEqual(
      expect.arrayContaining([
        "base-uri 'self'",
        "form-action 'self'",
        "frame-ancestors 'none'",
        "object-src 'none'",
      ])
    );
  });
});

describe('robots.txt and llms.txt', () => {
  it('lets crawlers in and points them at the sitemap', () => {
    const robots = read('public/robots.txt');
    expect(robots).toMatch(/User-agent: \*\s+Allow: \//);
    expect(robots).not.toMatch(/Disallow: \/\s*$/m);
    expect(robots).toContain(`Sitemap: ${siteUrl}/sitemap.xml`);
  });

  it.each(routes)('llms.txt lists %s', (route) => {
    const url = route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`;
    expect(read('public/llms.txt')).toContain(url);
  });
});

describe('index.html head', () => {
  const html = read('index.html');

  it('points icons and share images at files that exist', () => {
    const local = [...html.matchAll(/(?:href|content)="(?:https:\/\/modernstepsaba\.com)?(\/images\/[^"]+)"/g)].map(
      (m) => m[1]
    );
    expect(local.length).toBeGreaterThan(3);
    local.forEach((path) => expect(existsSync(join(root, 'public', path))).toBe(true));
  });

  it('uses the large share card that fits the 2240x1120 image', () => {
    expect(html).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });

  it('has a parseable business JSON-LD block without an FAQPage', () => {
    const json = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
    const data = JSON.parse(json);
    expect(data['@graph'][0]['@id']).toBe(`${siteUrl}/#business`);
    expect(data['@graph'].some((n) => n['@type'] === 'FAQPage')).toBe(false);
  });
});

describe('structured data for the real pages', () => {
  const cities = cityRoutes(PAGE_HEAD);

  it('lists every Virginia city page in the service area', () => {
    const served = areaServed(PAGE_HEAD).map((place) => place.name);
    cities.forEach((route) => expect(served).toContain(cityName(PAGE_HEAD[route].title)));
    expect(served).toContain('Montclair');
    expect(served).toContain('Dumfries');
    expect(served).toContain('Garrisonville');
  });

  it.each(cities)('%s gets a Service scoped to its own city', (route) => {
    const service = routeNodes(siteUrl, route, PAGE_HEAD).find((n) => n['@type'] === 'Service');
    expect(service.areaServed.name).toBe(cityName(PAGE_HEAD[route].title));
    expect(service.url).toBe(`${siteUrl}${route}`);
  });

  it('claims no service in Maryland, where enrollment has not opened', () => {
    const types = routeNodes(siteUrl, '/aba-therapy-maryland', PAGE_HEAD).map((n) => n['@type']);
    expect(types).not.toContain('Service');
  });
});
