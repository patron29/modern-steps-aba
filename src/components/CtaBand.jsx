import { FaPhone } from 'react-icons/fa';
import { PHONE_DISPLAY, PHONE_HREF } from '../config/site.js';
import BookLink from './BookLink';

// The invitation that closes every city, service and guide page.
export default function CtaBand() {
  return (
    <section className="bg-tan py-16 md:py-20">
      <div className="container-custom">
        <h2>Ready to Get Started?</h2>
        <p className="mt-4 max-w-2xl text-xl">
          Now enrolling with no waitlist. Book a free consultation or call us Mon-Fri, 8am-6pm.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <BookLink>Book a Free Consultation</BookLink>
          <a href={PHONE_HREF} className="btn-outline text-primary">
            <FaPhone aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
