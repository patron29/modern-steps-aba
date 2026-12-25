import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import process from 'node:process';
import { PAGE_HEAD } from '../data/pageHead.js';
import { FAQS } from '../data/faqs.js';
import { cityName, pageName, routeNodes } from '../../scripts/structured-data.mjs';

// The build scripts read and write dist/. Here dist/ is a Map, so nothing on
// disk changes; every other path is read from the repo.
const dist = vi.hoisted(() => new Map());
vi.mock('node:fs', async (importOriginal) => {
  const real = await importOriginal();
  const fake = {
    ...real,
    existsSync: (path) => dist.has(path),
    mkdirSync: () => {},
    readFileSync: (path, ...rest) =>
      dist.has(path) ? dist.get(path) : real.readFileSync(path, ...rest),
    writeFileSync: (path, text) => dist.set(path, text),
  };
  return { ...fake, default: fake };
});

const { readFileSync } = await vi.importActual('node:fs');
// `vite build` moves the module script from the body to the head.
const moduleScript = '<script type="module" src="/src/main.jsx"></script>';
const template = readFileSync('index.html', 'utf-8')
  .replace(moduleScript, '')
  .replace('</head>', `${moduleScript}</head>`);
const siteUrl = 'https://modernstepsaba.com';
const routes = Object.keys(PAGE_HEAD);
const fileFor = (route) => (route === '/' ? 'dist/index.html' : `dist${route}/index.html`);
const parse = (html) => new DOMParser().parseFromString(html, 'text/html');
const graph = (html) =>
  JSON.parse(parse(html).querySelector('script[type="application/ld+json"]').textContent)['@graph'];

const prerender = () => import('../../scripts/prerender.mjs');
const verify = () => import('../../scripts/verify-dist.mjs');

beforeEach(() => {
  vi.resetModules();
  dist.clear();
  dist.set('dist/index.html', template);
  vi.spyOn(console, 'log').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.doUnmock('../data/faqs.js');
});

describe('prerender', () => {
  it('writes every page with its own head, content and structured data', async () => {
    await prerender();
    for (const route of routes) {
      const html = dist.get(fileFor(route));
      const doc = parse(html);
      const { title, description } = PAGE_HEAD[route];
      const url = route === '/' ? siteUrl : siteUrl + route;
      const content = (selector) => doc.querySelector(selector).getAttribute('content');
      expect(doc.title).toBe(title);
      expect(content('meta[name="description"]')).toBe(description);
      expect(content('meta[property="og:title"]')).toBe(title);
      expect(content('meta[property="og:description"]')).toBe(description);
      expect(content('meta[property="og:url"]')).toBe(url);
      expect(content('meta[name="twitter:title"]')).toBe(title);
      expect(content('meta[name="twitter:description"]')).toBe(description);
      expect(doc.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(url);
      expect(doc.querySelectorAll('#root h1')).toHaveLength(1);
    }
  });

  it('puts the questions and answers in the homepage data only', async () => {
    await prerender();
    const withFaq = routes.filter((route) =>
      graph(dist.get(fileFor(route))).some((node) => node['@type'] === 'FAQPage')
    );
    expect(withFaq).toEqual(['/']);
    const faq = graph(dist.get('dist/index.html')).find((node) => node['@type'] === 'FAQPage');
    expect(faq.mainEntity.map((q) => [q.name, q.acceptedAnswer.text])).toEqual(
      FAQS.map((f) => [f.question, f.answer])
    );
  });

  it('lists every page in the sitemap', async () => {
    await prerender();
    const urls = [...dist.get('dist/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    expect(urls).toEqual(routes.map((route) => siteUrl + route));
  });

  it('stops when App.jsx has a route without a title, and the other way round', async () => {
    dist.set('src/App.jsx', '<Route path="/" /><Route path="/brand-new" /><Route path="*" />');
    const error = await prerender().catch((e) => e);
    expect(error.message).toMatch(/^Route drift: in App\.jsx but not prerender: \/brand-new;/);
    expect(error.message).toContain('/privacy-policy');
    expect(dist.has('dist/sitemap.xml')).toBe(false);
  });

  it('names no missing route on the side that has none', async () => {
    const app = readFileSync('src/App.jsx', 'utf-8');
    dist.set('src/App.jsx', app.replace('path="/privacy-policy"', 'path="*"'));
    await expect(prerender()).rejects.toThrow(
      'Route drift: in App.jsx but not prerender: none; in prerender but not App.jsx: /privacy-policy'
    );
    vi.resetModules();
    dist.set('src/App.jsx', `${app}<Route path="/extra" />`);
    await expect(prerender()).rejects.toThrow('/extra; in prerender but not App.jsx: none');
  });

  it('stops when the page has nowhere to put the content', async () => {
    dist.set('dist/index.html', template.replace('id="root"', 'id="app"'));
    await expect(prerender()).rejects.toThrow('Prerender failed to inject content for /');
  });

  it('stops when the structured data block is missing', async () => {
    dist.set('dist/index.html', template.replace('application/ld+json', 'text/plain'));
    await expect(prerender()).rejects.toThrow('failed to find structured data for /');
  });

  it('stops when the FAQ data would land on another page', async () => {
    dist.set('dist/index.html', template.replace('"@graph": [', '"@graph": [{ "@type": "FAQPage" },'));
    await expect(prerender()).rejects.toThrow(/FAQPage structured data found on non-homepage route/);
  });

  it('stops when there are no questions at all', async () => {
    vi.doMock('../data/faqs.js', () => ({ FAQS: [] }));
    await expect(prerender()).rejects.toThrow('No FAQs found');
  });
});

describe('verify-dist', () => {
  let exit;
  beforeEach(async () => {
    exit = vi.spyOn(process, 'exit').mockImplementation(() => {});
    await prerender();
  });
  const report = () => console.error.mock.calls.flat().join('\n');
  const change = (route, from, to) => {
    const before = dist.get(fileFor(route));
    const after = before.replace(from, to);
    expect(after).not.toBe(before);
    dist.set(fileFor(route), after);
  };

  it('passes the pages the prerender step wrote', async () => {
    await verify();
    expect(report()).toBe('');
    expect(exit).not.toHaveBeenCalled();
    expect(console.log).toHaveBeenLastCalledWith(
      `Checked ${routes.length} prerendered pages and the sitemap`
    );
  });

  const page = '/resources';
  it.each([
    ['title', page, /<title>.*?<\/title>/, '<title>Other</title>', 'wrong <title>'],
    ['description', page, /name="description" content="/, 'name="description" content="x', 'wrong meta description'],
    ['canonical', page, /rel="canonical" href="/, 'rel="canonical" href="x', 'wrong canonical'],
    ['og:url', page, /property="og:url" content="/, 'property="og:url" content="x', 'wrong og:url'],
    ['og:title', page, /property="og:title" content="/, 'property="og:title" content="x', 'wrong og:title'],
    ['second h1', page, '<h1', '<h1></h1><h1', 'has 2 h1 elements'],
    ['no h1', page, /<h1[\s\S]*?<\/h1>/, '', 'has 0 h1 elements'],
    ['empty page', page, /<div id="root">[\s\S]*<\/div>(\s*)<\/body>/, '<div id="root"><h1>Hi</h1></div>$1</body>', 'almost no prerendered text'],
    ['no page body', page, 'id="root"', 'id="app"', 'almost no prerendered text'],
    ['broken data', page, '"@graph"', '@graph', 'structured data does not parse\n- /resources: no MedicalBusiness node\n- /resources: breadcrumb missing or extra'],
    ['no business', page, '"MedicalBusiness"', '"Thing"', 'no MedicalBusiness node'],
    ['no breadcrumb', page, '"BreadcrumbList"', '"Thing"', 'breadcrumb missing or extra'],
    ['FAQ elsewhere', page, '"WebSite"', '"FAQPage"', 'FAQPage on the wrong page'],
    ['hidden headline', '/', '<h1', '<h1 style="opacity:0"', 'hero headline is hidden until JavaScript runs'],
    ['off-screen menu', '/', '<nav', '<nav style="transform:translateY(-100px)"', 'menu is off-screen until JavaScript runs'],
  ])('fails the build for: %s', async (_name, route, from, to, message) => {
    change(route, from, to);
    await verify();
    expect(report()).toBe(`Prerendered output check failed:\n- ${route}: ${message}`);
    expect(exit).toHaveBeenCalledWith(1);
  });

  it('fails the build when a page was not written', async () => {
    dist.delete(fileFor(page));
    await verify();
    expect(report()).toContain(`${page}: missing ${fileFor(page)}`);
    expect(exit).toHaveBeenCalledWith(1);
  });

  it.each([
    ['drops a page', (xml) => xml.replace(/<url>[\s\S]*?<\/url>/, '')],
    ['lists a page that does not exist', (xml) => xml.replace('/privacy-policy<', '/other<')],
  ])('fails the build when the sitemap %s', async (_name, edit) => {
    dist.set('dist/sitemap.xml', edit(dist.get('dist/sitemap.xml')));
    await verify();
    expect(report()).toContain('sitemap.xml: does not list exactly the prerendered pages');
    expect(exit).toHaveBeenCalledWith(1);
  });
});

describe('structured data names', () => {
  it('keeps a title that does not end in the brand', () => {
    expect(pageName('Parent Resources')).toBe('Parent Resources');
  });

  it('adds no Service to a city page whose title names no city', () => {
    const route = '/aba-therapy-somewhere-va';
    const head = { [route]: { title: 'Coming soon | Modern Steps ABA', description: 'Soon.' } };
    expect(cityName(head[route].title)).toBeNull();
    expect(routeNodes(siteUrl, route, head).map((node) => node['@type'])).toEqual(['BreadcrumbList']);
  });
});
