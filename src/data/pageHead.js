import { EMAIL, PHONE_DISPLAY } from '../config/site.js';
import { GUIDES } from './guides.js';

// Title and description for every page, in sitemap order. Used twice: by
// scripts/prerender.mjs for the HTML that ships, and by usePageHead in the
// browser. Keep them here only, so the two can never say different things.
export const PAGE_HEAD = {
  '/': {
    title: 'Modern Steps ABA | In-Home ABA Therapy Services in Virginia',
    description:
      `Modern Steps ABA provides in-home ABA therapy across Virginia. Now enrolling with no waitlist. Primarily ages 2-16, serving up to 21. We accept most Medicaid and commercial insurances. Call ${PHONE_DISPLAY}.`,
  },
  '/privacy-policy': {
    title: 'Privacy Policy | Modern Steps ABA',
    description: 'Privacy Policy for Modern Steps ABA - how we collect, use, and protect your information.',
  },
  '/terms-of-service': {
    title: 'Terms of Service | Modern Steps ABA',
    description: 'Terms of Service for Modern Steps ABA in-home ABA therapy services in Virginia.',
  },
  '/resources': {
    title: 'Parent Resources | Modern Steps ABA',
    description:
      'Plain-language guides for parents: how ABA therapy starts in Virginia, what ABA terms mean, and how to choose between in-home and center-based ABA.',
  },
  ...Object.fromEntries(
    GUIDES.map((guide) => [
      `/resources/${guide.slug}`,
      { title: `${guide.title} | Modern Steps ABA`, description: guide.metaDescription },
    ])
  ),
  '/services/in-home-aba-therapy': {
    title: 'In-Home ABA Therapy | Modern Steps ABA',
    description:
      `In-home ABA therapy across Virginia from Modern Steps ABA, a BCBA-owned provider. Evidence-based care at home, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/services/early-intervention-aba': {
    title: 'Early Intervention ABA Therapy | Modern Steps ABA',
    description:
      `Early intervention ABA therapy at home from Modern Steps ABA, primarily starting at age 2. Play-based learning for toddlers and preschoolers. Call ${PHONE_DISPLAY}.`,
  },
  '/services/functional-behavior-assessment': {
    title: 'Functional Behavior Assessment (FBA) | Modern Steps ABA',
    description:
      `A Functional Behavior Assessment (FBA) from a Modern Steps ABA BCBA identifies why challenging behavior happens and builds the plan to change it. Call ${PHONE_DISPLAY}.`,
  },
  '/services/natural-environment-teaching': {
    title: 'Natural Environment Teaching (NET) | Modern Steps ABA',
    description:
      `Natural Environment Teaching (NET) builds skills through play and daily routines at home. From Modern Steps ABA, a BCBA-owned provider across Virginia. Call ${PHONE_DISPLAY}.`,
  },
  '/services/caregiver-training': {
    title: 'Caregiver Training for ABA Therapy | Modern Steps ABA',
    description:
      `Caregiver training and support is built into every Modern Steps ABA plan, using the Behavioral Skills Training model. No waitlist. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-woodbridge-va': {
    title: 'ABA Therapy in Woodbridge, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Woodbridge, VA and Prince William County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-richmond-va': {
    title: 'ABA Therapy in Richmond, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Richmond, VA, including Chesterfield and Henrico Counties. BCBA-owned provider, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-manassas-va': {
    title: 'ABA Therapy in Manassas, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Manassas, VA and western Prince William County. BCBA-owned provider, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-alexandria-va': {
    title: 'ABA Therapy in Alexandria, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Alexandria, VA and nearby Fairfax County communities. BCBA-owned provider, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-fairfax-va': {
    title: 'ABA Therapy in Fairfax, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Fairfax, VA and Fairfax County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-fredericksburg-va': {
    title: 'ABA Therapy in Fredericksburg, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Fredericksburg, VA and Spotsylvania County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-stafford-va': {
    title: 'ABA Therapy in Stafford, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Stafford, VA and Stafford County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-dumfries-va': {
    title: 'ABA Therapy in Dumfries, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Dumfries, VA and Prince William County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-garrisonville-va': {
    title: 'ABA Therapy in Garrisonville, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Garrisonville, VA and Stafford County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-montclair-va': {
    title: 'ABA Therapy in Montclair, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Montclair, VA and Prince William County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-arlington-va': {
    title: 'ABA Therapy in Arlington, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Arlington, VA and Arlington County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-springfield-va': {
    title: 'ABA Therapy in Springfield, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Springfield, VA and Fairfax County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-dale-city-va': {
    title: 'ABA Therapy in Dale City, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Dale City, VA and Prince William County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-chesterfield-va': {
    title: 'ABA Therapy in Chesterfield, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Chesterfield, VA and Chesterfield County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-midlothian-va': {
    title: 'ABA Therapy in Midlothian, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Midlothian, VA and Chesterfield County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-henrico-va': {
    title: 'ABA Therapy in Henrico, VA | Modern Steps ABA',
    description:
      `In-home ABA therapy in Henrico, VA and Henrico County from Modern Steps ABA. BCBA-owned, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-northern-virginia': {
    title: 'In-Home ABA Therapy in Northern Virginia | Modern Steps ABA',
    description:
      `In-home ABA therapy across Northern Virginia, from Arlington and Alexandria to Woodbridge, Stafford, and Fredericksburg. BCBA-owned provider, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`,
  },
  '/aba-therapy-maryland': {
    title: 'ABA Therapy in Maryland, Coming Soon | Modern Steps ABA',
    description:
      `Modern Steps ABA does not yet provide ABA therapy in Maryland. Enrollment is in progress. Join the Maryland interest list to be notified when enrollment opens. Call ${PHONE_DISPLAY} or email ${EMAIL}.`,
  },
};
