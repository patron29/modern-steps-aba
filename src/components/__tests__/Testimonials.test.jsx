import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithRouter } from '../../test/helpers';
import Testimonials from '../Testimonials';

describe('Testimonials', () => {
  it('renders the section with id "testimonials"', () => {
    renderWithRouter(<Testimonials />);
    expect(document.getElementById('testimonials')).toBeInTheDocument();
  });

  it('renders the section heading', () => {
    renderWithRouter(<Testimonials />);
    expect(screen.getByRole('heading', { name: 'What Families Say' })).toBeInTheDocument();
  });

  it('shows every review at once, with its author', () => {
    renderWithRouter(<Testimonials />);
    const reviews = [...document.querySelectorAll('figure')].map((figure) => figure.textContent);
    expect(reviews).toHaveLength(3);
    expect(reviews[0]).toMatch(/expertise and professionalism were exceptional.*Jaspreet/);
    expect(reviews[1]).toMatch(/appreciate all their help.*Blair Engleman/);
    expect(reviews[2]).toMatch(/wonderful to work with.*Muzhda Sharifi/);
  });

  it('gives every star rating a name', () => {
    renderWithRouter(<Testimonials />);
    expect(screen.getAllByRole('img', { name: '5 out of 5 stars' })).toHaveLength(3);
    expect(screen.getByRole('img', { name: 'Rated 5 out of 5 stars on Google' })).toBeInTheDocument();
  });

  it('renders the disclaimer', () => {
    renderWithRouter(<Testimonials />);
    expect(screen.getByText(/Reviews are voluntary/)).toBeInTheDocument();
  });
});
