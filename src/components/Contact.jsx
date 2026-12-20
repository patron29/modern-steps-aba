import { FaEnvelope } from 'react-icons/fa';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF, HOURS_SHORT } from '../config/site.js';
import BookLink from './BookLink';

export default function Contact() {
  return (
    <section id="contact" className="bg-tan">
      <div className="container-custom section-padding grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2>Get a Free Consultation</h2>
          <p className="mt-4 text-xl">
            Reach out to us and we will get back to you as soon as possible!
          </p>
          <h3 className="mt-10">Ready to Get Started?</h3>
          <p className="mt-2 mb-6">
            Schedule your free consultation today and take the first step toward progress.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BookLink />
            <a href={EMAIL_HREF} className="btn-outline text-primary">
              <FaEnvelope aria-hidden="true" />
              Email Us
            </a>
          </div>
        </div>

        <dl className="space-y-6">
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={PHONE_HREF} className="inline-block text-[clamp(2.25rem,5vw,3.5rem)] font-extrabold leading-tight text-primary hover:underline">
                {PHONE_DISPLAY}
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={EMAIL_HREF} className="link inline-block py-1 text-[clamp(1.1875rem,2.2vw,1.625rem)] wrap-anywhere">
                {EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd className="text-[clamp(1.1875rem,2.2vw,1.625rem)] font-bold">{HOURS_SHORT}</dd>
          </div>
        </dl>
      </div>
      <img
        src="/images/hero-image.avif"
        alt="Teddy bears embracing - compassionate care"
        loading="lazy"
        width="1452"
        height="364"
        className="h-48 w-full object-cover md:h-auto"
      />
    </section>
  );
}
