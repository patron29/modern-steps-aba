import { describe, it, expect } from 'vitest';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../test/helpers';
import FAQ from '../FAQ';
import Process from '../Process';
import VirginiaMap from '../VirginiaMap';
import { FAQS } from '../../data/faqs.js';

describe('FAQ accordion', () => {
  const question = (index) => screen.getByRole('button', { name: FAQS[index].question, hidden: true });
  const panel = (index) => document.getElementById(question(index).getAttribute('aria-controls'));

  it('shows the answer that belongs to the question', async () => {
    renderWithRouter(<FAQ />);
    await userEvent.setup().click(question(2));
    expect(panel(2)).toHaveTextContent(FAQS[2].answer);
  });

  it('keeps one answer open at a time', async () => {
    renderWithRouter(<FAQ />);
    await userEvent.setup().click(question(1));
    expect(question(0)).toHaveAttribute('aria-expanded', 'false');
    // A closed answer stays in the page; the .answer style hides it.
    expect(panel(0)).toHaveAttribute('data-open', 'false');
    expect(panel(1)).toHaveAttribute('data-open', 'true');
  });

  it('closes the open answer when it is pressed again', async () => {
    renderWithRouter(<FAQ />);
    await userEvent.setup().click(question(0));
    const open = screen
      .getAllByRole('button', { hidden: true })
      .filter((button) => button.getAttribute('aria-expanded') === 'true');
    expect(open).toEqual([]);
  });

  it('opens with Enter and closes with Space', async () => {
    const user = userEvent.setup();
    renderWithRouter(<FAQ />);
    question(3).focus();
    await user.keyboard('{Enter}');
    expect(question(3)).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard(' ');
    expect(question(3)).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('Insurance and language picker', () => {
  const shown = () => [...document.querySelectorAll('#process .journey')].filter((steps) => !steps.hidden);
  const option = (name) => screen.getByRole('radio', { name });

  it('shows one set of steps at a time, Medicaid in English first', () => {
    renderWithRouter(<Process />);
    expect(document.querySelectorAll('#process .journey')).toHaveLength(4);
    expect(shown()).toHaveLength(1);
    expect(shown()[0].querySelector('img')).toHaveAttribute('src', '/images/process-medicaid.webp');
    expect(option('Medicaid')).toBeChecked();
    expect(option('English')).toBeChecked();
  });

  it.each([
    ['Medicaid', 'Español', 'medicaid-spanish'],
    ['Commercial Insurance', 'English', 'commercial'],
    ['Commercial Insurance', 'Español', 'commercial-spanish'],
  ])('shows the steps for %s in %s', async (plan, language, slug) => {
    const user = userEvent.setup();
    renderWithRouter(<Process />);
    await user.click(option(plan));
    await user.click(option(language));
    expect(shown()).toHaveLength(1);
    expect(shown()[0].querySelector('img')).toHaveAttribute('src', `/images/process-${slug}.webp`);
  });

  it('works from the keyboard, with one tab stop per group', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Process />);
    await user.tab();
    expect(screen.getAllByRole('link', { name: 'Book a Consultation' })[0]).toHaveFocus();
    await user.tab();
    expect(option('Medicaid')).toHaveFocus();
    for (const [key, name] of [
      ['ArrowRight', 'Commercial Insurance'],
      ['ArrowRight', 'Medicaid'],
      ['ArrowLeft', 'Commercial Insurance'],
      ['ArrowUp', 'Medicaid'],
      ['ArrowDown', 'Commercial Insurance'],
      ['ArrowDown', 'Medicaid'],
      ['End', 'Commercial Insurance'],
      ['Home', 'Medicaid'],
      ['a', 'Medicaid'],
    ]) {
      await user.keyboard(`{${key}}`);
      expect(option(name)).toHaveFocus();
      expect(option(name)).toBeChecked();
    }
    await user.tab();
    expect(option('English')).toHaveFocus();
  });
});

describe('VirginiaMap', () => {
  const pins = () => [...document.querySelectorAll('svg g')].filter((g) => g.style.cursor === 'pointer');

  it('has a text description for screen readers', () => {
    renderWithRouter(<VirginiaMap />);
    expect(screen.getByRole('img', { name: /Map of Virginia/ })).toBeInTheDocument();
  });

  it('pins all 95 counties and 38 independent cities, and says so', () => {
    renderWithRouter(<VirginiaMap />);
    expect(pins()).toHaveLength(95 + 38);
    expect(screen.getByText(/Counties & Cities/)).toHaveTextContent('(133)');
  });

  it('keeps every pin inside the drawing', () => {
    renderWithRouter(<VirginiaMap />);
    const [x, y, width, height] = screen.getByRole('img').getAttribute('viewBox').split(' ').map(Number);
    const outside = pins()
      .map((pin) => pin.querySelector('circle'))
      .filter((circle) => {
        const cx = Number(circle.getAttribute('cx'));
        const cy = Number(circle.getAttribute('cy'));
        return !(cx > x && cx < x + width && cy > y && cy < y + height);
      });
    expect(outside).toEqual([]);
  });

  it('names a place while the pointer is on it, one at a time', () => {
    renderWithRouter(<VirginiaMap />);
    const names = () => [...document.querySelectorAll('svg text')].map((text) => text.textContent);
    expect(names()).toEqual([]);
    fireEvent.mouseEnter(pins()[0]);
    expect(names()).toEqual(['Accomack']);
    fireEvent.mouseLeave(pins()[0]);
    fireEvent.mouseEnter(pins()[132]);
    expect(names()).toEqual(['Winchester']);
    fireEvent.mouseLeave(pins()[132]);
    expect(names()).toEqual([]);
  });

  it('gives every place its own label, in front of every dot', () => {
    renderWithRouter(<VirginiaMap />);
    const labels = pins().map((pin) => {
      fireEvent.mouseEnter(pin);
      const label = document.querySelector('svg text');
      // SVG paints in document order: the label's group has to come last.
      expect(label.parentElement).toBe(document.querySelector('svg').lastElementChild);
      expect(label.parentElement).toHaveAttribute('pointer-events', 'none');
      const name = label.textContent;
      fireEvent.mouseLeave(pin);
      return name;
    });
    expect(new Set(labels).size).toBe(133);
  });
});
