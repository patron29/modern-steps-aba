import { describe, it, expect } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import process from 'node:process';
import { screen } from '@testing-library/react';
import { renderWithRouter } from '../../test/helpers';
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

  it('renders all four steps', () => {
    renderWithRouter(<Process />);
    expect(screen.getByText('Free Consultation')).toBeInTheDocument();
    expect(screen.getByText('Comprehensive Assessment')).toBeInTheDocument();
    expect(screen.getByText('Personalized Treatment Plan')).toBeInTheDocument();
    expect(screen.getByText('Begin Therapy')).toBeInTheDocument();
  });

  it('renders step numbers', () => {
    renderWithRouter(<Process />);
    expect(screen.getByText('1', { selector: 'span.text-4xl' })).toBeInTheDocument();
    expect(screen.getByText('2', { selector: 'span.text-4xl' })).toBeInTheDocument();
    expect(screen.getByText('3', { selector: 'span.text-4xl' })).toBeInTheDocument();
    expect(screen.getByText('4', { selector: 'span.text-4xl' })).toBeInTheDocument();
  });

  it('renders Calendly CTA link', () => {
    renderWithRouter(<Process />);
    const cta = screen.getByText('Book a Consultation');
    expect(cta.closest('a')).toHaveAttribute('target', '_blank');
    expect(cta.closest('a')).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('shows the Medicaid and commercial insurance infographics with alt text', () => {
    renderWithRouter(<Process />);
    const medicaid = screen.getByAltText(/Medicaid process/i);
    const commercial = screen.getByAltText(/Commercial Insurance process/i);
    expect(medicaid).toHaveAttribute('src', '/images/process-medicaid.webp');
    expect(commercial).toHaveAttribute('src', '/images/process-commercial.webp');
    for (const img of [medicaid, commercial]) {
      expect(img).toHaveAttribute('width', '1152');
      expect(img).toHaveAttribute('height', '2048');
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img.getAttribute('srcset')).toMatch(/-576\.webp 576w/);
    }
  });

  it('shows the Spanish Medicaid and commercial insurance infographics with alt text', () => {
    renderWithRouter(<Process />);
    const medicaid = screen.getByAltText(
      'Proceso de Medicaid: tu camino para comenzar la terapia ABA',
    );
    const commercial = screen.getByAltText(
      'Proceso de seguro comercial: tu camino para comenzar la terapia ABA',
    );
    expect(medicaid).toHaveAttribute('src', '/images/process-medicaid-spanish.webp');
    expect(commercial).toHaveAttribute('src', '/images/process-commercial-spanish.webp');
    for (const img of [medicaid, commercial]) {
      expect(img).toHaveAttribute('width', '1152');
      expect(img).toHaveAttribute('height', '2048');
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img.getAttribute('srcset')).toMatch(/1152w/);
    }
  });

  it('gives the infographic steps as text too', () => {
    renderWithRouter(<Process />);
    const lists = document.querySelectorAll('#process figcaption ol');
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

  it('ships every infographic file it points to, sized for a fast load', () => {
    renderWithRouter(<Process />);
    const files = [...document.querySelectorAll('#process img')].flatMap((img) =>
      img.getAttribute('srcset').split(',').map((part) => part.trim().split(' ')[0]),
    );
    expect(files).toHaveLength(6);
    for (const file of files) {
      const path = join(process.cwd(), 'public', file);
      expect(existsSync(path), file).toBe(true);
      // The English infographics were re-encoded to stay under 200 KB. The
      // Spanish ones are supplied as-is, so they get a higher cap.
      const limit = file.includes('-spanish') ? 512 * 1024 : 200 * 1024;
      expect(statSync(path).size, file).toBeLessThan(limit);
    }
  });
});
