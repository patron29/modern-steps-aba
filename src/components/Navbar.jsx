import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { HiMenu, HiX } from 'react-icons/hi';
import BookLink from './BookLink';
import { scrollToSection } from '../utils/scrollToSection.js';

const navLinks = [
  { name: 'Home', href: 'home' },
  { name: 'About', href: 'about' },
  { name: 'Services', href: 'services' },
  { name: 'Process', href: 'process' },
  { name: 'Team', href: 'team' },
  { name: 'FAQ', href: 'faq' },
  { name: 'Contact', href: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // The navbar lets the homepage hero show through at the top of the page.
  // Every other page, and the homepage once scrolled, gets a solid bar.
  const isSolid = scrolled || location.pathname !== '/';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsOpen(false);
    // If we're not on the home page, navigate there first
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      // We're on the home page, just scroll to the section
      scrollToSection(sectionId);
    }
  };

  // Handle scroll after navigation from another page
  useEffect(() => {
    if (location.state?.scrollTo) {
      setTimeout(() => scrollToSection(location.state.scrollTo), 100);
      // Clear the state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b text-ink transition-colors duration-200 ${
        isSolid ? 'border-line' : 'border-transparent'
      }`}
      style={{ backgroundColor: isSolid ? '#ffffff' : 'transparent' }}
    >
      <div className="container-custom flex h-18 items-center justify-between lg:h-20">
        {/* The file has wide empty margins, so the picture is cropped to the logo. */}
        <a href="/" onClick={(e) => handleNavClick(e, 'home')}>
          <img
            src="/images/logo-192.png"
            alt="Modern Steps ABA"
            width="192"
            height="192"
            className="h-14 w-31 object-cover lg:h-16 lg:w-35"
          />
        </a>

        <div className="hidden items-center lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={`/#${link.href}`}
              onClick={(e) => handleNavClick(e, link.href)}
              className="flex min-h-11 items-center px-3.5 font-medium underline-offset-8 hover:text-primary hover:underline"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <BookLink className="btn-primary min-h-12 px-6" />
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="-mr-2 flex size-12 items-center justify-center text-primary lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <HiX size={30} aria-hidden="true" /> : <HiMenu size={30} aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white pb-28 lg:hidden"
        >
          <div className="container-custom py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={`/#${link.href}`}
                onClick={(e) => handleNavClick(e, link.href)}
                className="block py-2.5 font-heading text-[1.75rem] font-semibold text-primary"
              >
                {link.name}
              </a>
            ))}
            <BookLink className="btn-primary mt-6 w-full" onClick={() => setIsOpen(false)} />
          </div>
        </div>
      )}
    </nav>
  );
}
