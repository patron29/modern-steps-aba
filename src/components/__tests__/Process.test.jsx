import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithRouter } from '../../test/helpers';
import { CALENDLY_URL } from '../../config/site.js';
import Process from '../Process';

describe('Process', () => {
  it('renders the section with id "process"', () => {
    renderWithRouter(<Process />);
    expect(document.getElementById('process')).toBeInTheDocument();
  });

  it('renders the section heading', () => {
    renderWithRouter(<Process />);
    expect(screen.getByText(/Getting Started is/i)).toBeInTheDocument();
  });

  it('tells the four steps in order, with headings and no numbers', () => {
    renderWithRouter(<Process />);
    const list = document.querySelector('#process ol');
    const steps = [...list.children];
    expect(steps.map((step) => step.querySelector('h3').textContent)).toEqual([
      'Free Consultation',
      'Comprehensive Assessment',
      'Personalized Treatment Plan',
      'Begin Therapy',
    ]);
    for (const step of steps) {
      expect(step.querySelector('p').textContent.length).toBeGreaterThan(40);
    }
    expect(list.textContent).not.toMatch(/\d/);
  });

  it('offers the booking link in the first step and again at the end', () => {
    renderWithRouter(<Process />);
    const links = screen.getAllByRole('link', { name: 'Book a Consultation' });
    expect(links).toHaveLength(2);
    expect(document.querySelector('#process ol > li')).toContainElement(links[0]);
    for (const link of links) {
      expect(link).toHaveAttribute('href', CALENDLY_URL);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    }
  });

  it('lists the steps for each plan and language as text, without pictures', () => {
    renderWithRouter(<Process />);
    expect(document.querySelector('#process img')).toBeNull();
    const lists = document.querySelectorAll('#process .journey ol');
    expect(lists).toHaveLength(4);
    expect(lists[0].querySelectorAll('li')).toHaveLength(10);
    expect(lists[1].querySelectorAll('li')).toHaveLength(11);
    expect(lists[1].textContent).toMatch(/Pre-authorization submitted/);
    expect(lists[0].textContent).not.toMatch(/Pre-authorization/);
    expect(lists[2].querySelectorAll('li')).toHaveLength(10);
    expect(lists[3].querySelectorAll('li')).toHaveLength(11);
    expect(lists[3].textContent).toMatch(/Preautorización enviada/);
    expect(lists[2].textContent).not.toMatch(/Preautorización/);
  });
});
