import { FaPhone } from 'react-icons/fa';
import { PHONE_DISPLAY, PHONE_HREF } from '../config/site.js';
import BookLink from './BookLink';

// The invitation that closes every city, service and guide page.
export default function CtaBand() {
  return (
    <section className="bg-mint py-14 md:py-20">
      <div className="container-custom grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div>
          <h2>Ready to Get Started?</h2>
          <p className="lead mt-4 max-w-2xl">
            Now enrolling with no waitlist. Book a free consultation or call us Mon-Fri, 8am-6pm.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookLink>Book a Free Consultation</BookLink>
          <a href={PHONE_HREF} className="btn-outline text-primary">
            <FaPhone aria-hidden="true" /> {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
