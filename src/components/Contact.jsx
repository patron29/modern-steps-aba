import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF, HOURS_SHORT } from '../config/site.js';
import BookLink from './BookLink';

export default function Contact() {
  return (
    <section id="contact" className="bg-mint">
      <div className="container-custom grid gap-10 py-16 md:py-20 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2>Get a Free Consultation</h2>
          <p className="lead mt-4">
            Reach out to us and we will get back to you as soon as possible!
          </p>
          <h3 className="mt-10">Ready to Get Started?</h3>
          <p className="mt-1">Schedule your free consultation today.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <BookLink />
            <a href={EMAIL_HREF} className="btn-outline text-primary">
              Email Us
            </a>
          </div>
        </div>

        <dl className="space-y-6">
          <div>
            <dt>Phone</dt>
            <dd>
              <a
                href={PHONE_HREF}
                className="inline-block py-1 font-heading text-[clamp(2.25rem,5vw,3.75rem)] leading-tight font-semibold whitespace-nowrap text-primary underline-offset-8 hover:underline"
              >
                {PHONE_DISPLAY}
              </a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={EMAIL_HREF} className="link inline-block max-w-full py-1 text-lg [overflow-wrap:anywhere] md:text-xl">
                {EMAIL}
              </a>
            </dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd className="py-1 text-lg font-semibold md:text-xl">{HOURS_SHORT}</dd>
          </div>
        </dl>
      </div>
      <img
        src="/images/hero-image.avif"
        alt="Teddy bears embracing - compassionate care"
        loading="lazy"
        width="1452"
        height="364"
        className="h-56 w-full object-cover object-[52%_40%] md:h-88"
      />
    </section>
  );
}
