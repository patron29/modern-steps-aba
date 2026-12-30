import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithRouter } from '../../test/helpers';
import About from '../About';

describe('About', () => {
  it('renders the section with id "about"', () => {
    renderWithRouter(<About />);
    expect(document.getElementById('about')).toBeInTheDocument();
  });

  it('renders the heading', () => {
    renderWithRouter(<About />);
    expect(screen.getByText(/Build Skills at Home/i)).toBeInTheDocument();
  });

  it('gives at least the years its own founder story states', () => {
    renderWithRouter(<About />);
    expect(screen.getByText('12+')).toBeInTheDocument();
    expect(screen.getByText(/over 12 years in ABA/)).toBeInTheDocument();
  });

  it('leaves the selling points to TrustBar', () => {
    renderWithRouter(<About />);
    expect(screen.queryByText('Compassionate Care')).not.toBeInTheDocument();
    expect(screen.queryByText('Individualized')).not.toBeInTheDocument();
  });

  it('renders all about images with alt text', () => {
    renderWithRouter(<About />);
    expect(screen.getByAltText('Parent carrying one child on their shoulders and holding another')).toBeInTheDocument();
    expect(screen.getByAltText('Parent and child learning together')).toBeInTheDocument();
    expect(screen.getByAltText('Child drawing and creating art')).toBeInTheDocument();
  });

  it('uses local image paths (not external URLs)', () => {
    renderWithRouter(<About />);
    const images = screen.getAllByRole('img');
    images.forEach((img) => {
      const src = img.getAttribute('src');
      if (src) {
        expect(src).toMatch(/^\/images\//);
      }
    });
  });

  it('has lazy loading on images', () => {
    renderWithRouter(<About />);
    const img = screen.getByAltText('Parent carrying one child on their shoulders and holding another');
    expect(img).toHaveAttribute('loading', 'lazy');
  });
});
