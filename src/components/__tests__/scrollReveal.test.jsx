import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { act, screen, waitFor } from '@testing-library/react';
import { MotionGlobalConfig } from 'framer-motion';
import { renderWithRouter } from '../../test/helpers';
import { trackSections } from '../../test/scroll';
import About from '../About';
import AreasWeServe from '../AreasWeServe';
import Contact from '../Contact';
import FAQ from '../FAQ';
import Process from '../Process';
import Services from '../Services';
import Team from '../Team';
import Testimonials from '../Testimonials';
import TrustBar from '../TrustBar';
import WhyChooseUs from '../WhyChooseUs';

const sections = {
  About,
  AreasWeServe,
  Contact,
  FAQ,
  Process,
  Services,
  Team,
  Testimonials,
  TrustBar,
  WhyChooseUs,
};

const hiddenParts = () =>
  [...document.querySelectorAll('[style]')].filter((el) => el.style.opacity === '0');

describe('sections that fade in on scroll', () => {
  let page;
  beforeEach(() => {
    MotionGlobalConfig.skipAnimations = true;
    page = trackSections();
  });
  afterEach(() => {
    MotionGlobalConfig.skipAnimations = false;
    page.restore();
  });

  it.each(Object.keys(sections))('%s is hidden until reached, then fully shown', async (name) => {
    const Section = sections[name];
    renderWithRouter(<Section />);
    const heading = screen.getAllByRole('heading', { hidden: true })[0];
    expect(heading).not.toBeVisible();

    act(() => page.scrollIntoView());

    await waitFor(() => expect(heading).toBeVisible());
    await waitFor(() => expect(hiddenParts()).toEqual([]));
  });
});
