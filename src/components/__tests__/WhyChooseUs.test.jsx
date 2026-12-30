import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithRouter } from '../../test/helpers';
import WhyChooseUs from '../WhyChooseUs';
import { CALENDLY_URL } from '../../config/site.js';

describe('WhyChooseUs', () => {
  it('renders the section with id "why-choose-us"', () => {
    renderWithRouter(<WhyChooseUs />);
    expect(document.getElementById('why-choose-us')).toBeInTheDocument();
  });

  it('renders the section heading with "Modern Steps"', () => {
    renderWithRouter(<WhyChooseUs />);
    const heading = screen.getByRole('heading', { level: 2 });
    expect(heading.textContent).toContain('Modern Steps');
    expect(heading.textContent).toContain('Difference');
  });

  it('leaves the selling points to TrustBar', () => {
    renderWithRouter(<WhyChooseUs />);
    expect(screen.queryAllByRole('heading', { level: 3 })).toEqual([]);
  });

  it('does not offer clinic-based as a service option', () => {
    renderWithRouter(<WhyChooseUs />);
    expect(screen.queryByText(/clinic-based/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Multiple Settings/i)).not.toBeInTheDocument();
  });

  it('renders the Book a Consultation CTA', () => {
    renderWithRouter(<WhyChooseUs />);
    const cta = screen.getByText('Book a Consultation');
    expect(cta.closest('a')).toHaveAttribute('href', CALENDLY_URL);
    expect(cta.closest('a')).toHaveAttribute('target', '_blank');
  });
});
