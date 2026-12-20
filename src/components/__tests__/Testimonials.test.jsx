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

  it('shows every review with its author', () => {
    renderWithRouter(<Testimonials />);
    expect(screen.getByText(/Heather and charlie/i)).toBeInTheDocument();
    for (const name of ['Samantha Lee', 'Jaspreet', 'Blair Engleman', 'Muzhda Sharifi']) {
      expect(screen.getByText(name)).toBeInTheDocument();
    }
  });

  it('names the star ratings for screen readers', () => {
    renderWithRouter(<Testimonials />);
    expect(screen.getAllByRole('img', { name: '5 out of 5 stars' })).toHaveLength(4);
    expect(
      screen.getByRole('img', { name: 'Rated 5 out of 5 stars on Google' })
    ).toBeInTheDocument();
  });

  it('renders the disclaimer', () => {
    renderWithRouter(<Testimonials />);
    expect(screen.getByText(/Reviews are voluntary/)).toBeInTheDocument();
  });
});
