import { FaPhone } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { PHONE_HREF } from '../config/site.js';
import { scrollToSection } from '../utils/scrollToSection.js';

// Fixed to the bottom of the screen on phones. Footer leaves room for it.
export default function MobileContactButton() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleClick = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: 'contact' } });
    } else {
      scrollToSection('contact');
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-tan bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={PHONE_HREF} className="btn-outline px-3 text-primary">
        <FaPhone aria-hidden="true" />
        Call
      </a>
      <a href="/#contact" onClick={handleClick} className="btn-primary px-3" aria-label="Contact us">
        Contact us
      </a>
    </div>
  );
}
