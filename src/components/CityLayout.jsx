import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usePageHead } from '../utils/usePageHead.js';
import CtaBand from './CtaBand';
import PageHeader from './PageHeader';
import { TextSections, CommonQuestions } from './TextSections';

const serviceLinks = [
  { name: 'In-Home ABA Therapy', href: '/services/in-home-aba-therapy' },
  { name: 'Early Intervention ABA', href: '/services/early-intervention-aba' },
  { name: 'Functional Behavior Assessment', href: '/services/functional-behavior-assessment' },
  { name: 'Natural Environment Teaching', href: '/services/natural-environment-teaching' },
  { name: 'Caregiver Training & Support', href: '/services/caregiver-training' },
];

// The city pages take turns with these, so neighbouring towns do not all open
// with one picture. The toy train photo belongs to the homepage.
const photos = [
  {
    src: '/images/about-3.jpg',
    alt: 'Parent carrying one child on their shoulders and holding another',
    width: 600,
    height: 500,
  },
  {
    src: '/images/about-2.jpg',
    alt: 'Parent and child learning together',
    width: 600,
    height: 500,
  },
  {
    src: '/images/service-1.jpg',
    alt: 'An adult and a child planting together in a garden box',
    width: 600,
    height: 700,
  },
];

export default function CityLayout({ path, heading, intro = [], areas = [], sections = [], faqs, nearby }) {
  usePageHead(path);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <div className="pt-18 lg:pt-20">
      <PageHeader heading={heading} photo={photos[path.length % photos.length]}>
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </PageHeader>
      <div className="container-custom py-6">
        <section className="row">
          <h2>Areas We Serve</h2>
          <ul className="columns-2 gap-8 sm:columns-3">
            {areas.map((a) => (
              <li key={a} className="break-inside-avoid pb-2">{a}</li>
            ))}
          </ul>
        </section>
        <TextSections sections={sections} />
        {faqs && <CommonQuestions faqs={faqs} />}
        <section className="row">
          <h2>Our Services</h2>
          <ul>
            {serviceLinks.map((s) => (
              <li key={s.href}>
                <Link to={s.href} className="link inline-block py-2.5">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        {nearby && (
          <section className="row">
            <h2>Also Serving Nearby</h2>
            <div className="flex flex-wrap gap-x-7">
              {nearby.map((n) => (
                <Link key={n.href} to={n.href} className="link py-2.5">
                  {n.name}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <CtaBand />
    </div>
  );
}
