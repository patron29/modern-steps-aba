import { describe, it, expect, beforeEach } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../test/helpers';
import { AppRoutes } from '../../App';
import GuidePage from '../GuidePage';
import ResourcesHub from '../ResourcesHub';
import { GUIDES } from '../../data/guides.js';
import { PAGE_HEAD } from '../../data/pageHead.js';

const main = () => within(screen.getByRole('main'));

describe('ResourcesHub', () => {
  it('introduces every guide and links to it', () => {
    renderWithRouter(<ResourcesHub />);
    for (const guide of GUIDES) {
      expect(screen.getByRole('link', { name: guide.title })).toHaveAttribute(
        'href',
        `/resources/${guide.slug}`
      );
      expect(screen.getByText(guide.metaDescription)).toBeInTheDocument();
    }
  });

  it('opens a guide, with its own title, from the hub', async () => {
    window.scrollTo.mockClear();
    renderWithRouter(<AppRoutes />, { route: '/resources' });
    const [guide] = GUIDES;
    await userEvent.setup().click(main().getByRole('link', { name: guide.title }));
    expect(main().getByRole('heading', { level: 1 })).toHaveTextContent(guide.title);
    expect(document.title).toBe(PAGE_HEAD[`/resources/${guide.slug}`].title);
    expect(window.scrollTo).toHaveBeenLastCalledWith(0, 0);
  });
});

describe('GuidePage', () => {
  beforeEach(() => {
    document.title = 'Before';
  });

  it.each(GUIDES.map((guide) => [guide.slug, guide]))('%s shows all of its content', (slug, guide) => {
    renderWithRouter(<GuidePage slug={slug} />);
    const text = document.body.textContent;
    expect(text).toContain(guide.intro);
    for (const section of guide.sections) {
      expect(screen.getByRole('heading', { name: section.heading })).toBeInTheDocument();
      for (const line of [...(section.paragraphs ?? []), ...(section.bullets ?? [])]) {
        expect(text).toContain(line);
      }
    }
    for (const { term, definition } of guide.terms ?? []) {
      expect(screen.getByRole('heading', { name: term })).toBeInTheDocument();
      expect(text).toContain(definition);
    }
  });

  it.each(GUIDES.map((guide) => guide.slug))('%s links to the other guides but not itself', (slug) => {
    renderWithRouter(<GuidePage slug={slug} />);
    const hrefs = screen.getAllByRole('link').map((link) => link.getAttribute('href'));
    for (const other of GUIDES) {
      expect(hrefs.includes(`/resources/${other.slug}`)).toBe(other.slug !== slug);
    }
  });

  it('explains an unknown guide and leads back to the list', () => {
    renderWithRouter(<GuidePage slug="no-such-guide" />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Guide Not Found');
    expect(screen.getByRole('link', { name: 'Browse Parent Resources' })).toHaveAttribute(
      'href',
      '/resources'
    );
    expect(document.title).toBe('Before');
  });
});
