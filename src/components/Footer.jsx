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
    <footer className="bg-primary-dark pb-24 text-lg text-white md:pb-0">
      <div className="container-custom py-14 md:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="mb-3 text-2xl">Quick Links</h2>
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
            <h2 className="mb-3 text-2xl">Our Services</h2>
            <ul>
              {services.map((service) => (
                <li key={service.name}>
                  <Link to={service.href} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-8 mb-3 text-2xl">Parent Resources</h2>
            <ul>
              {resources.map((resource) => (
                <li key={resource.name}>
                  <Link to={resource.href} className={linkClass}>
                    {resource.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-2xl">Areas We Serve</h2>
            <ul className="columns-2 sm:columns-1">
              {areas.map((area) => (
                <li key={area.name} className="break-inside-avoid">
                  <Link to={area.href} className={linkClass}>
                    {area.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-2xl">Contact Us</h2>
            <ul>
              <li>
                <a href={PHONE_HREF} className={linkClass}>
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={EMAIL_HREF} className={`${linkClass} wrap-anywhere`}>
                  {EMAIL}
                </a>
              </li>
              <li className="py-1.5">Serving families across Virginia</li>
            </ul>
            <div className="mt-3 -ml-3 flex">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex size-12 items-center justify-center hover:text-secondary"
                >
                  <social.icon size={24} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-white/30 pt-8 md:flex-row md:items-center md:gap-10">
          <a href="/#home" onClick={(e) => handleSectionClick(e, 'home')} className="self-start">
            <img
              src="/images/logo.png"
              alt="Modern Steps ABA"
              loading="lazy"
              width="500"
              height="500"
              className="h-16 w-35 object-cover brightness-0 invert"
            />
          </a>
          <p className="max-w-lg">
            Modern Steps ABA offers in-home ABA therapy, empowering individuals
            with autism to grow and thrive.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-2 text-base md:flex-row md:items-center md:gap-8">
          <p>&copy; {currentYear} Modern Steps ABA. All rights reserved.</p>
          <Link to="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>
          <Link to="/terms-of-service" className={linkClass}>
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
