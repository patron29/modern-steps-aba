import { describe, it, expect } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouter } from '../../test/helpers';
import FAQ from '../FAQ';
import Testimonials from '../Testimonials';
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
    await waitFor(() => expect(panel(0)).toBeNull());
    expect(panel(1)).toBeInTheDocument();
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

describe('Testimonials carousel', () => {
  const button = (name) => screen.getByRole('button', { name, hidden: true });
  const author = () => screen.getByRole('heading', { level: 4, hidden: true }).textContent;

  it('jumps to a review from its dot', async () => {
    renderWithRouter(<Testimonials />);
    await userEvent.setup().click(button('Go to testimonial 3'));
    expect(author()).toBe('Blair Engleman');
    expect(screen.getByText(/appreciate all their help/)).toBeInTheDocument();
  });

  it('wraps from the last review to the first', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Testimonials />);
    const first = author();
    await user.click(button('Go to testimonial 4'));
    expect(author()).not.toBe(first);
    await user.click(button('Next testimonial'));
    expect(author()).toBe(first);
  });

  it('goes back and forth from the keyboard', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Testimonials />);
    const first = author();
    button('Next testimonial').focus();
    await user.keyboard('{Enter}');
    expect(author()).not.toBe(first);
    button('Previous testimonial').focus();
    await user.keyboard(' ');
    expect(author()).toBe(first);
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

  it('gives every place its own label', () => {
    renderWithRouter(<VirginiaMap />);
    const labels = pins().map((pin) => {
      fireEvent.mouseEnter(pin);
      const label = pin.querySelector('text').textContent;
      fireEvent.mouseLeave(pin);
      return label;
    });
    expect(new Set(labels).size).toBe(133);
  });
});
