import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CityLayout from '../CityLayout';
import ServiceLayout from '../ServiceLayout';
import { PAGE_HEAD } from '../../data/pageHead.js';
import { CALENDLY_URL, PHONE_DISPLAY, PHONE_HREF } from '../../config/site.js';

const layouts = [
  ['CityLayout', CityLayout, '/aba-therapy-fairfax-va', '/aba-therapy-stafford-va'],
  ['ServiceLayout', ServiceLayout, '/services/caregiver-training', '/services/in-home-aba-therapy'],
];

const headings = () => screen.getAllByRole('heading').map((heading) => heading.textContent);

describe.each(layouts)('%s', (_name, Layout, path, otherPath) => {
  beforeEach(() => window.scrollTo.mockClear());

  it('renders with only a path and a heading', () => {
    render(<Layout path={path} heading="Plain page" />, { wrapper: MemoryRouter });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Plain page');
    expect(headings()).not.toContain('Common Questions');
    expect(headings()).not.toContain('Also Serving Nearby');
  });

  it('always offers booking and a phone call', () => {
    render(<Layout path={path} heading="Plain page" />, { wrapper: MemoryRouter });
    expect(screen.getByRole('link', { name: 'Book a Free Consultation' })).toHaveAttribute(
      'href',
      CALENDLY_URL
    );
    expect(screen.getByRole('link', { name: PHONE_DISPLAY })).toHaveAttribute('href', PHONE_HREF);
  });

  it('renders the intro, section text, bullets and questions it is given', () => {
    render(
      <Layout
        path={path}
        heading="Full page"
        intro={['First paragraph', 'Second paragraph']}
        sections={[
          { heading: 'Text only', body: 'Body text' },
          { heading: 'List only', bullets: ['One', 'Two'] },
        ]}
        faqs={[{ q: 'A question?', a: 'An answer.' }]}
      />,
      { wrapper: MemoryRouter }
    );
    for (const text of ['First paragraph', 'Second paragraph', 'Body text', 'An answer.']) {
      expect(screen.getByText(text)).toBeInTheDocument();
    }
    expect(headings()).toEqual(
      expect.arrayContaining(['Text only', 'List only', 'Common Questions', 'A question?'])
    );
    const items = screen.getAllByRole('listitem').map((item) => item.textContent);
    expect(items).toEqual(expect.arrayContaining(['One', 'Two']));
  });

  it('starts at the top with the right title each time the page changes', () => {
    const { rerender } = render(<Layout path={path} heading="A" />, { wrapper: MemoryRouter });
    expect(document.title).toBe(PAGE_HEAD[path].title);
    expect(window.scrollTo).toHaveBeenCalledTimes(1);
    rerender(<Layout path={otherPath} heading="B" />);
    expect(document.title).toBe(PAGE_HEAD[otherPath].title);
    expect(window.scrollTo).toHaveBeenCalledTimes(2);
    expect(window.scrollTo).toHaveBeenLastCalledWith(0, 0);
  });
});

describe('layout extras', () => {
  it('CityLayout lists the areas and links the nearby pages', () => {
    render(
      <CityLayout
        path="/aba-therapy-fairfax-va"
        heading="City"
        areas={['Burke', 'Vienna']}
        nearby={[{ name: 'Arlington', href: '/aba-therapy-arlington-va' }]}
      />,
      { wrapper: MemoryRouter }
    );
    expect(screen.getByText('Burke')).toBeInTheDocument();
    expect(screen.getByText('Vienna')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Arlington' })).toHaveAttribute(
      'href',
      '/aba-therapy-arlington-va'
    );
  });

  it('ServiceLayout links the pages a section points to', () => {
    render(
      <ServiceLayout
        path="/services/in-home-aba-therapy"
        heading="Service"
        sections={[{ heading: 'Where', links: [{ to: '/aba-therapy-richmond-va', label: 'Richmond' }] }]}
      />,
      { wrapper: MemoryRouter }
    );
    expect(screen.getByRole('link', { name: 'Richmond' })).toHaveAttribute(
      'href',
      '/aba-therapy-richmond-va'
    );
  });
});

describe('the look of the pages', () => {
  const cityPaths = Object.keys(PAGE_HEAD).filter((path) => /^\/aba-therapy-.*(-va|virginia)$/.test(path));
  const photoOf = (path) => {
    const { container, unmount } = render(<CityLayout path={path} heading="Town" />, { wrapper: MemoryRouter });
    const src = container.querySelector('header img').getAttribute('src');
    unmount();
    return src;
  };

  it('opens the city pages with several photos, none of them the homepage train', () => {
    const used = cityPaths.map(photoOf);
    expect(cityPaths.length).toBeGreaterThan(10);
    expect(new Set(used).size).toBe(3);
    used.forEach((src) => expect(src).not.toContain('train'));
  });

  it('uses no cream or tan', () => {
    const sources = import.meta.glob('/src/**/*.{jsx,css}', { query: '?raw', import: 'default', eager: true });
    const offenders = Object.entries(sources)
      .filter(([file, text]) => !file.includes('__tests__') && /(bg|text|border|color)-(cream|tan)\b/.test(text))
      .map(([file]) => file);
    expect(Object.keys(sources).length).toBeGreaterThan(20);
    expect(offenders).toEqual([]);
  });
});
