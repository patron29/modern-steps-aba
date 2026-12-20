import { Link } from 'react-router-dom';
import VirginiaMap from './VirginiaMap';

const areas = [
  { name: 'Woodbridge', href: '/aba-therapy-woodbridge-va' },
  { name: 'Richmond', href: '/aba-therapy-richmond-va' },
  { name: 'Manassas', href: '/aba-therapy-manassas-va' },
  { name: 'Alexandria', href: '/aba-therapy-alexandria-va' },
  { name: 'Fairfax', href: '/aba-therapy-fairfax-va' },
  { name: 'Fredericksburg', href: '/aba-therapy-fredericksburg-va' },
  { name: 'Stafford', href: '/aba-therapy-stafford-va' },
  { name: 'Arlington', href: '/aba-therapy-arlington-va' },
  { name: 'Springfield', href: '/aba-therapy-springfield-va' },
  { name: 'Dale City', href: '/aba-therapy-dale-city-va' },
  { name: 'Chesterfield', href: '/aba-therapy-chesterfield-va' },
  { name: 'Midlothian', href: '/aba-therapy-midlothian-va' },
  { name: 'Henrico', href: '/aba-therapy-henrico-va' },
];

export default function AreasWeServe() {
  return (
    <section id="areas" className="section-padding">
      <div className="container-custom">
        <h2>Areas We Serve</h2>
        <p className="mt-4 max-w-2xl text-xl">
          In-home ABA therapy across Virginia - choose your area to see how we serve families near you. Now enrolling with no waitlist.
        </p>

        <div className="mt-10">
          <VirginiaMap />
        </div>

        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {areas.map((area) => (
            <li key={area.href}>
              <Link to={area.href} className="link inline-block py-2">
                ABA Therapy in {area.name}, VA
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 border-t border-tan pt-6">
          <Link to="/aba-therapy-maryland" className="link inline-block py-1">
            Maryland — Coming soon: enrollment in progress. Join the Maryland interest list
          </Link>
        </p>
      </div>
    </section>
  );
}
