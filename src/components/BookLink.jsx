import { FaCalendarAlt } from 'react-icons/fa';
import { CALENDLY_URL } from '../config/site.js';

export default function BookLink({ className = 'btn-primary', children = 'Book a Consultation', ...rest }) {
  return (
    <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
      <FaCalendarAlt aria-hidden="true" />
      {children}
    </a>
  );
}
