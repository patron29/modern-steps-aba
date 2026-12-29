import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF, FACEBOOK_URL, INSTAGRAM_URL } from '../config/site.js';
import { scrollToSection } from '../utils/scrollToSection.js';

const quickLinks = [
  { name: 'Home', href: 'home' },
  { name: 'About Us', href: 'about' },
  { name: 'Services', href: 'services' },
  { name: 'Our Process', href: 'process' },
  { name: 'Our Team', href: 'team' },
  { name: 'FAQ', href: 'faq' },
  { name: 'Contact', href: 'contact' },
];

const services = [
  { name: 'In-Home ABA Therapy', href: '/services/in-home-aba-therapy' },
  { name: 'Early Intervention ABA', href: '/services/early-intervention-aba' },
  { name: 'Functional Behavior Assessment', href: '/services/functional-behavior-assessment' },
  { name: 'Natural Environment Teaching', href: '/services/natural-environment-teaching' },
  { name: 'Caregiver Training & Support', href: '/services/caregiver-training' },
];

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
  { name: 'Maryland (Coming soon)', href: '/aba-therapy-maryland' },
];

const resources = [
  { name: 'Parent Resources', href: '/resources' },
  { name: 'Starting ABA Therapy in Virginia', href: '/resources/starting-aba-therapy-virginia' },
  { name: 'ABA Terms in Plain Language', href: '/resources/aba-terms-glossary' },
  { name: 'In-Home vs. Center-Based ABA', href: '/resources/in-home-vs-center-based-aba' },
];

const socialLinks = [
  { icon: FaFacebookF, href: FACEBOOK_URL, label: 'Facebook' },
  { icon: FaInstagram, href: INSTAGRAM_URL, label: 'Instagram' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      scrollToSection(sectionId);
    }
  };

  const linkClass = 'inline-block py-1.5 underline-offset-4 hover:underline';

  return (
    // The extra room at the bottom on phones is for the contact bar.
    <footer className="bg-primary pb-24 text-base leading-normal text-white md:pb-0">
      <div className="container-custom grid gap-x-10 gap-y-12 py-14 md:grid-cols-2 md:py-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,4fr)_minmax(0,5fr)]">
        <div>
          <a
            href="/#home"
            onClick={(e) => handleSectionClick(e, 'home')}
            className="inline-block"
          >
            <img
              src="/images/logo-192.png"
              alt="Modern Steps ABA"
              width="192"
              height="192"
              loading="lazy"
              className="h-18 w-40 object-cover brightness-0 invert"
            />
          </a>
          <p className="mt-5 max-w-64">
            Modern Steps ABA provides in-home ABA therapy for individuals
            with autism.
          </p>
          <div className="mt-3 -ml-3 flex">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex size-12 items-center justify-center rounded-full hover:bg-primary-dark"
              >
                <social.icon size={22} aria-hidden="true" />
              </a>
            ))}
          </div>
          <h4 className="mt-8 mb-2 text-xl">Contact Us</h4>
          <a href={PHONE_HREF} className={linkClass}>{PHONE_DISPLAY}</a>
          <br />
          <a href={EMAIL_HREF} className={`${linkClass} [overflow-wrap:anywhere]`}>{EMAIL}</a>
          <p className="py-1.5">Serving families across Virginia</p>
        </div>

        <div>
          <h4 className="mb-2 text-xl">Quick Links</h4>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={`/#${link.href}`}
                  onClick={(e) => handleSectionClick(e, link.href)}
                  className={linkClass}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2 text-xl">Our Services</h4>
          <ul>
            {services.map((service) => (
              <li key={service.name}>
                <Link to={service.href} className={linkClass}>{service.name}</Link>
              </li>
            ))}
          </ul>
          <h4 className="mt-8 mb-2 text-xl">Parent Resources</h4>
          <ul>
            {resources.map((resource) => (
              <li key={resource.name}>
                <Link to={resource.href} className={linkClass}>{resource.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2 text-xl">Areas We Serve</h4>
          <ul className="columns-2 gap-6">
            {areas.map((area) => (
              <li key={area.name} className="break-inside-avoid">
                <Link to={area.href} className={linkClass}>{area.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-custom">
        <div className="flex flex-col gap-2 border-t border-white/25 py-6 md:flex-row md:items-center md:justify-between">
          <p>&copy; {currentYear} Modern Steps ABA. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className={linkClass}>Privacy Policy</Link>
            <Link to="/terms-of-service" className={linkClass}>Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
