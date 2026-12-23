import { describe, it, expect } from 'vitest';
import {
  areaServed,
  cityName,
  enrichGraph,
  routeNodes,
} from '../../scripts/structured-data.mjs';

const siteUrl = 'https://modernstepsaba.com';

const head = {
  '/': { title: 'Modern Steps ABA | In-Home ABA Therapy Services in Virginia', description: 'Home.' },
  '/resources': { title: 'Parent Resources | Modern Steps ABA', description: 'Hub.' },
  '/resources/aba-terms-glossary': {
    title: 'ABA Terms in Plain Language: A Glossary for Parents | Modern Steps ABA',
    description: 'Glossary.',
  },
  '/services/in-home-aba-therapy': { title: 'In-Home ABA Therapy | Modern Steps ABA', description: 'In-home.' },
  '/aba-therapy-woodbridge-va': { title: 'ABA Therapy in Woodbridge, VA | Modern Steps ABA', description: 'Woodbridge.' },
  '/aba-therapy-dale-city-va': { title: 'ABA Therapy in Dale City, VA | Modern Steps ABA', description: 'Dale City.' },
  '/aba-therapy-northern-virginia': {
    title: 'In-Home ABA Therapy in Northern Virginia | Modern Steps ABA',
    description: 'NoVA.',
  },
  '/aba-therapy-maryland': { title: 'ABA Therapy in Maryland — Coming Soon | Modern Steps ABA', description: 'MD.' },
};

function baseGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [{ '@type': 'MedicalBusiness', '@id': `${siteUrl}/#business`, areaServed: { '@type': 'State', name: 'Virginia' } }],
  };
}

describe('structured data', () => {
  it('reads the city name from a city page title', () => {
    expect(cityName(head['/aba-therapy-dale-city-va'].title)).toBe('Dale City');
    expect(cityName(head['/aba-therapy-maryland'].title)).toBeNull();
  });

  it('lists Virginia and every Virginia city page as the service area', () => {
    const names = areaServed(head).map((place) => place.name);
    expect(names).toEqual(['Virginia', 'Woodbridge', 'Dale City']);
  });

  it('gives the homepage no breadcrumb and no service node', () => {
    expect(routeNodes(siteUrl, '/', head)).toEqual([]);
  });

  it('builds a three-level breadcrumb for a guide', () => {
    const [crumbs] = routeNodes(siteUrl, '/resources/aba-terms-glossary', head);
    expect(crumbs['@type']).toBe('BreadcrumbList');
    expect(crumbs.itemListElement.map((item) => item.name)).toEqual([
      'Home',
      'Parent Resources',
      'ABA Terms in Plain Language: A Glossary for Parents',
    ]);
    expect(crumbs.itemListElement[2].item).toBe(`${siteUrl}/resources/aba-terms-glossary`);
  });

  it('adds a city-scoped Service to a city page', () => {
    const nodes = routeNodes(siteUrl, '/aba-therapy-woodbridge-va', head);
    const service = nodes.find((node) => node['@type'] === 'Service');
    expect(service.name).toBe('ABA Therapy in Woodbridge, VA');
    expect(service.areaServed).toMatchObject({ '@type': 'City', name: 'Woodbridge' });
    expect(service.provider).toEqual({ '@id': `${siteUrl}/#business` });
  });

  it('adds a Service to service pages and the Northern Virginia page', () => {
    const service = routeNodes(siteUrl, '/services/in-home-aba-therapy', head).find((n) => n['@type'] === 'Service');
    expect(service.areaServed.name).toBe('Virginia');
    const nova = routeNodes(siteUrl, '/aba-therapy-northern-virginia', head).find((n) => n['@type'] === 'Service');
    expect(nova.areaServed.name).toBe('Northern Virginia');
  });

  it('gives the Maryland pre-launch page a breadcrumb but no Service', () => {
    const types = routeNodes(siteUrl, '/aba-therapy-maryland', head).map((node) => node['@type']);
    expect(types).toEqual(['BreadcrumbList']);
  });

  it('enriches the graph with the service area and a WebSite node', () => {
    const data = enrichGraph(baseGraph(), siteUrl, '/aba-therapy-woodbridge-va', head);
    const types = data['@graph'].map((node) => node['@type']);
    expect(types).toEqual(['MedicalBusiness', 'WebSite', 'BreadcrumbList', 'Service']);
    expect(data['@graph'][0].areaServed).toHaveLength(3);
  });

  it('fails loudly when the business node is missing', () => {
    expect(() => enrichGraph({ '@graph': [] }, siteUrl, '/', head)).toThrow(/MedicalBusiness/);
  });
});
