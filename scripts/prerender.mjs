import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { FAQS } from '../src/data/faqs.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const head = {
  '/': {
    title: 'Modern Steps ABA | In-Home ABA Therapy Services in Virginia',
    description:
      'Modern Steps ABA provides in-home ABA therapy across Virginia. Now enrolling with no waitlist. Primarily ages 2-16, serving up to 21. We accept most Medicaid and commercial insurances. Call (571) 866-0640.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Modern Steps ABA',
    description: 'Privacy Policy for Modern Steps ABA — how we collect, use, and protect your information.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | Modern Steps ABA',
    description: 'Terms of Service for Modern Steps ABA in-home ABA therapy services in Virginia.',
  },
  '/resources': {
    title: 'Parent Resources | Modern Steps ABA',
    description:
      'Plain-language guides for parents: how ABA therapy starts in Virginia, what ABA terms mean, and how to choose between in-home and center-based ABA.',
  },
  '/resources/starting-aba-therapy-virginia': {
    title: 'Starting ABA Therapy in Virginia: A Parent\'s Guide | Modern Steps ABA',
    description:
      'How to start ABA therapy in Virginia, step by step: diagnosis, insurance verification, the initial assessment, and what the first weeks of in-home ABA look like.',
  },
  '/resources/aba-terms-glossary': {
    title: 'ABA Terms in Plain Language: A Glossary for Parents | Modern Steps ABA',
    description:
      'BCBA, RBT, FBA, NET, BIP: the ABA therapy terms parents hear at assessments and IEP meetings, explained in plain language.',
  },
  '/resources/in-home-vs-center-based-aba': {
    title: 'In-Home vs. Center-Based ABA: How to Choose | Modern Steps ABA',
    description:
      'An honest comparison of in-home and center-based ABA therapy: how each works, who each one suits, and how to decide which setting fits your family.',
  },
  '/services/in-home-aba-therapy': {
    title: 'In-Home ABA Therapy | Modern Steps ABA',
    description:
      'In-home ABA therapy across Virginia from Modern Steps ABA. BCBA-led, evidence-based care at home, primarily ages 2-16, serving up to 21. Call (571) 866-0640.',
  },
  '/services/early-intervention-aba': {
    title: 'Early Intervention ABA Therapy | Modern Steps ABA',
    description:
      'Early intervention ABA therapy at home from Modern Steps ABA, primarily starting at age 2. Play-based learning for toddlers and preschoolers. Call (571) 866-0640.',
  },
  '/services/functional-behavior-assessment': {
    title: 'Functional Behavior Assessment (FBA) | Modern Steps ABA',
    description:
      'Functional behavior assessments from Modern Steps ABA: understand why challenging behavior happens and build a plan that works. Call (571) 866-0640.',
  },
  '/services/natural-environment-teaching': {
    title: 'Natural Environment Teaching (NET) | Modern Steps ABA',
    description:
      'Natural Environment Teaching from Modern Steps ABA: play-based ABA therapy that builds communication and learning into everyday moments. Call (571) 866-0640.',
  },
  '/services/caregiver-training': {
    title: 'Caregiver Training for ABA Therapy | Modern Steps ABA',
    description:
      'Caregiver training from Modern Steps ABA: learn the same strategies your child\'s ABA team uses, so progress keeps going between sessions. Call (571) 866-0640.',
  },
  '/aba-therapy-woodbridge-va': {
    title: 'ABA Therapy in Woodbridge, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Woodbridge, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-richmond-va': {
    title: 'ABA Therapy in Richmond, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Richmond, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-manassas-va': {
    title: 'ABA Therapy in Manassas, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Manassas, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-alexandria-va': {
    title: 'ABA Therapy in Alexandria, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Alexandria, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-fairfax-va': {
    title: 'ABA Therapy in Fairfax, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Fairfax, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-fredericksburg-va': {
    title: 'ABA Therapy in Fredericksburg, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Fredericksburg, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-stafford-va': {
    title: 'ABA Therapy in Stafford, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Stafford, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-dumfries-va': {
    title: 'ABA Therapy in Dumfries, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Dumfries, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-garrisonville-va': {
    title: 'ABA Therapy in Garrisonville, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Garrisonville, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-arlington-va': {
    title: 'ABA Therapy in Arlington, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Arlington, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-springfield-va': {
    title: 'ABA Therapy in Springfield, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Springfield, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-dale-city-va': {
    title: 'ABA Therapy in Dale City, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Dale City, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-chesterfield-va': {
    title: 'ABA Therapy in Chesterfield, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Chesterfield, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-midlothian-va': {
    title: 'ABA Therapy in Midlothian, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Midlothian, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-henrico-va': {
    title: 'ABA Therapy in Henrico, VA | Modern Steps ABA',
    description:
      'In-home ABA therapy in Henrico, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-northern-virginia': {
    title: 'ABA Therapy in Northern Virginia | Modern Steps ABA',
    description:
      'In-home ABA therapy across Northern Virginia — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.',
  },
  '/aba-therapy-maryland': {
    title: 'ABA Therapy in Maryland (Coming Soon) | Modern Steps ABA',
    description:
      'ABA therapy is coming to Maryland. Join the interest list for in-home ABA therapy — BCBA-led support for children with autism. Call (571) 866-0640.',
  },
};

// Single source of truth for routes: prerendered pages and the sitemap.
const ROUTES = Object.keys(head);

// ---------------------------------------------------------------------------
// Route parity guard
// ---------------------------------------------------------------------------
// The app shell is a plain HTML file with an empty <div id="root">. If the
// client-side router in src/App.jsx declared a route that the prerender
// script did not know about, the build would succeed and the deployed
// page for that route would render as an empty shell. To fail fast, the
// build aborts if the two route lists diverge.
//
// Known limitation: this is a lexical check on the App.jsx source — it can
// produce a false negative if a route path is built dynamically, but every
// route in this app is a literal string.
// ---------------------------------------------------------------------------
function readAppRoutes() {
  const appJsx = readFileSync(join(__dirname, '..', 'src', 'App.jsx'), 'utf8');
  const matches = [...appJsx.matchAll(/<Route\s+path="([^"]+)"/g)];
  return matches.map((m) => m[1]).filter((path) => path !== '*');
}

function assertRouteParity() {
  const appRoutes = readAppRoutes();
  const missingFromApp = ROUTES.filter((route) => !appRoutes.includes(route));
  const missingFromPrerender = appRoutes.filter((route) => !ROUTES.includes(route));
  if (missingFromApp.length > 0 || missingFromPrerender.length > 0) {
    console.error('Route parity check failed:');
    if (missingFromApp.length > 0) {
      console.error(`  In prerender list but missing from App.jsx: ${missingFromApp.join(', ')}`);
    }
    if (missingFromPrerender.length > 0) {
      console.error(`  In App.jsx but missing from prerender list: ${missingFromPrerender.join(', ')}`);
    }
    throw new Error('Route lists diverged — update both src/App.jsx and scripts/prerender.mjs.');
  }
}

// ---------------------------------------------------------------------------
// Sitemap
// ---------------------------------------------------------------------------
function writeSitemap() {
  const urls = ROUTES.map(
    (route) => `  <url><loc>https://modernstepsaba.com${route === '/' ? '' : route}</loc></url>`
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  writeFileSync(join(__dirname, '..', 'dist', 'sitemap.xml'), xml);
}

// ---------------------------------------------------------------------------
// Prerendering
// ---------------------------------------------------------------------------
// Render every route to dist/<route>/index.html with the correct <title> and
// <meta name="description">. Route segments under src/pages are rendered
// from dist-server/entry-server.js, which SSR-renders the router at the
// route and inlines the FAQ JSON-LD for every page whose URL is listed in
// src/data/faqs.js.
//
// The prerendered HTML is the file Vercel serves. Because the server bundle
// imports the same src/App.jsx as the client, a build-time failure here
// means the deployed page would have been broken, not just unstyled.
//
// dist-server/entry-server.js runs at build time only and is not served.
function renderFaqJsonLd() {
  return `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  })}</script>`;
}

function prerenderRoute(route, render, distDir) {
  const page = head[route];
  const html = render(route);
  const faqJsonLd = renderFaqJsonLd();
  // Every page ships the same FAQ JSON-LD payload: search engines use it
  // for rich results, and it is also the canonical FAQ text for this site.
  const withFaq = html.replace('</head>', `${faqJsonLd}</head>`);
  const withMeta = withFaq
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${page.description}" />`
    );
  const outDir = join(distDir, route === '/' ? '' : route);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), withMeta);
}

async function main() {
  assertRouteParity();
  const { render } = await import('../dist-server/entry-server.js');
  const distDir = join(__dirname, '..', 'dist');
  mkdirSync(distDir, { recursive: true });
  for (const route of ROUTES) {
    prerenderRoute(route, render, distDir);
    console.log(`Prerendered ${route}`);
  }
  writeSitemap();
  console.log(`Sitemap written with ${ROUTES.length} URLs`);
}

main();
