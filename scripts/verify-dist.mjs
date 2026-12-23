// Checks the prerendered site in dist/ after `npm run build`, the HTML that
// search engines actually receive. Run as the last build step, so a page
// that ships without its title, canonical, heading or structured data fails
// the build instead of reaching production.
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { PAGE_HEAD } from '../src/data/pageHead.js';

const siteUrl = 'https://modernstepsaba.com';
const problems = [];
const fail = (route, message) => problems.push(`${route}: ${message}`);

const attr = (html, pattern) => html.match(pattern)?.[1];

for (const [route, { title, description }] of Object.entries(PAGE_HEAD)) {
  const file =
    route === '/' ? 'dist/index.html' : join('dist', route.slice(1), 'index.html');
  if (!existsSync(file)) {
    fail(route, `missing ${file}`);
    continue;
  }
  const html = readFileSync(file, 'utf-8');
  const url = route === '/' ? siteUrl : `${siteUrl}${route}`;

  if (attr(html, /<title>(.*?)<\/title>/) !== title) fail(route, 'wrong <title>');
  if (attr(html, /<meta name="description" content="([^"]*)"/) !== description) {
    fail(route, 'wrong meta description');
  }
  if (attr(html, /<link rel="canonical" href="([^"]*)"/) !== url) fail(route, 'wrong canonical');
  if (attr(html, /<meta property="og:url" content="([^"]*)"/) !== url) fail(route, 'wrong og:url');
  if (attr(html, /<meta property="og:title" content="([^"]*)"/) !== title) fail(route, 'wrong og:title');

  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) fail(route, `has ${h1s.length} h1 elements`);

  const root = attr(html, /<div id="root">([\s\S]*)<\/div>\s*<\/body>/) ?? '';
  if (root.replace(/<[^>]+>/g, '').trim().length < 500) fail(route, 'almost no prerendered text');

  const json = attr(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  let graph = [];
  try {
    graph = JSON.parse(json)['@graph'];
  } catch {
    fail(route, 'structured data does not parse');
  }
  const types = graph.map((node) => node['@type']);
  if (!types.includes('MedicalBusiness')) fail(route, 'no MedicalBusiness node');
  if (types.includes('FAQPage') !== (route === '/')) fail(route, 'FAQPage on the wrong page');
  if ((route !== '/') !== types.includes('BreadcrumbList')) fail(route, 'breadcrumb missing or extra');
}

// The homepage's first screen must be readable before any JavaScript runs.
const home = readFileSync('dist/index.html', 'utf-8');
const heroH1 = attr(home, /<h1([^>]*)>/) ?? '';
if (/opacity:0[;"]/.test(heroH1)) fail('/', 'hero headline is hidden until JavaScript runs');
if (/<nav[^>]*translateY\(-100/.test(home)) fail('/', 'menu is off-screen until JavaScript runs');

const sitemap = readFileSync('dist/sitemap.xml', 'utf-8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expected = Object.keys(PAGE_HEAD).map((r) => (r === '/' ? `${siteUrl}/` : `${siteUrl}${r}`));
if (locs.length !== expected.length || expected.some((u) => !locs.includes(u))) {
  fail('sitemap.xml', 'does not list exactly the prerendered pages');
}

if (problems.length) {
  console.error(`Prerendered output check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Checked ${expected.length} prerendered pages and the sitemap`);
