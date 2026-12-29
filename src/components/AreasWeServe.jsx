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
  { name: 'Dumfries', href: '/aba-therapy-dumfries-va' },
  { name: 'Garrisonville', href: '/aba-therapy-garrisonville-va' },
  { name: 'Montclair', href: '/aba-therapy-montclair-va' },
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
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          <h2>Areas We Serve</h2>
          <p className="lead text-muted">
            In-home ABA therapy across Virginia - choose your area to see how we serve families near you. Now enrolling with no waitlist.
          </p>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
          <VirginiaMap />
          <ul className="grid grid-cols-2 gap-x-6">
            {areas.map((area) => (
              <li key={area.href} className="border-b border-line">
                <Link
                  to={area.href}
                  className="flex min-h-12 items-center py-2 font-semibold underline-offset-4 hover:text-primary hover:underline"
                >
                  {/* The full phrase is what search engines and screen readers get. */}
                  <span className="sr-only">ABA Therapy in </span>
                  {area.name}
                  <span className="sr-only">, VA</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-10">
          <Link to="/aba-therapy-maryland" className="link inline-block py-2">
            Maryland, coming soon: enrollment in progress. Join the Maryland interest list
          </Link>
        </p>
      </div>
    </section>
  );
}
