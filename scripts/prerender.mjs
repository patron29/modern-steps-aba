import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { render } from '../dist-server/entry-server.js';
import { FAQS } from '../src/data/faqs.js';
import { PAGE_HEAD } from '../src/data/pageHead.js';
import { enrichGraph } from './structured-data.mjs';

const siteUrl = 'https://modernstepsaba.com';
const routes = Object.keys(PAGE_HEAD);
const template = readFileSync('dist/index.html', 'utf-8');

// Route coverage guard: the routes rendered here must be exactly the routes
// declared in src/App.jsx, so the two lists can never drift apart silently.
// The catch-all "*" route is not a real URL and is excluded.
if (!FAQS.length) {
  throw new Error('No FAQs found in src/data/faqs.js');
}

const appRoutes = new Set(
  [...readFileSync('src/App.jsx', 'utf-8').matchAll(/<Route\s+path="([^"]+)"/g)]
    .map((match) => match[1])
    .filter((path) => path.startsWith('/'))
    .map((path) => (path.startsWith('/') ? path : `/${path}`))
);
const prerenderRoutes = new Set(routes);
const onlyInApp = [...appRoutes].filter((route) => !prerenderRoutes.has(route));
const onlyInPrerender = [...prerenderRoutes].filter(
  (route) => !appRoutes.has(route)
);
if (onlyInApp.length || onlyInPrerender.length) {
  throw new Error(
    `Route drift: in App.jsx but not prerender: ${onlyInApp.join(', ') || 'none'}; in prerender but not App.jsx: ${onlyInPrerender.join(', ') || 'none'}`
  );
}

for (const route of routes) {
  const appHtml = render(route);
  let html = template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`
  );
  if (html === template) {
    throw new Error(`Prerender failed to inject content for ${route}`);
  }

  const { title, description } = PAGE_HEAD[route];
  const canonical =
    route === '/' ? siteUrl : `${siteUrl}${route}`;
  html = html.replace(
    /<title>.*?<\/title>/,
    `<title>${title}</title>`
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${title}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${description}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${title}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${description}" />`
  );

  // The FAQPage schema is generated from src/data/faqs.js and belongs to
  // the homepage only. The template no longer contains it: append it for
  // the homepage, and fail the build if it ever shows up on another route.
  let structuredDataFound = false;
  html = html.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/,
    (match, open, json, close) => {
      structuredDataFound = true;
      const data = enrichGraph(JSON.parse(json), siteUrl, route, PAGE_HEAD);
      if (route === '/') {
        data['@graph'].push({
          '@type': 'FAQPage',
          mainEntity: FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        });
      } else if (
        data['@graph'].some((node) => node['@type'] === 'FAQPage')
      ) {
        throw new Error(
          `FAQPage structured data found on non-homepage route ${route}`
        );
      }
      return open + JSON.stringify(data, null, 2) + close;
    }
  );
  if (!structuredDataFound) {
    throw new Error(`Prerender failed to find structured data for ${route}`);
  }

  const outPath =
    route === '/'
      ? 'dist/index.html'
      : join('dist', route.slice(1), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log('Prerendered', route);
}

// Generate the sitemap from the same routes map used for prerendering, so
// it can never drift from the pages the build actually emits.
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(
    (route) =>
      `  <url>\n    <loc>${route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`}</loc>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync('dist/sitemap.xml', sitemap);
console.log('Generated dist/sitemap.xml');
