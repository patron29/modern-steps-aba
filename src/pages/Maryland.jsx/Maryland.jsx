import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF } from '../config/site.js';

const faqs = [
  {
    question: 'Is Modern Steps ABA currently providing ABA therapy in Maryland?',
    answer:
      'No — not yet. Services are not yet available in Maryland. Enrollment is in progress, and we are working toward serving families in Maryland. Join the Maryland interest list below and we will notify you as soon as enrollment opens.',
  },
  {
    question: 'When will enrollment open in Maryland?',
    answer:
      'We do not have an opening date yet. We are completing the steps needed to serve families in Maryland, including Maryland licensure, before we can enroll families or begin services. Join the interest list and we will let you know as soon as enrollment opens.',
  },
  {
    question: 'What ages will you serve in Maryland?',
    answer:
      'We plan to serve primarily ages 2–16, serving clients up to 21 — the same age range we serve in Virginia.',
  },
  {
    question: 'Will ABA therapy in Maryland be in-home?',
    answer:
      'Yes — when we launch in Maryland, we plan to offer in-home ABA therapy, delivered in your home, as we do in Virginia.',
  },
  {
    question: 'How do I join the Maryland interest list?',
    answer:
      'Call us at (571) 866-0640 or email mchoudhary@modernstepsaba.com and let us know you would like to join the Maryland interest list. We will notify you when enrollment opens.',
  },
  {
    question: 'I live in Virginia. Can I enroll now?',
    answer:
      'Yes. We are enrolling now in Virginia with no waitlist. Visit our Northern Virginia page to learn more about ABA therapy in Northern Virginia.',
  },
];

export default function Maryland() {
  useEffect(() => {
    document.title = 'ABA Therapy in Maryland — Coming Soon | Modern Steps ABA';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Modern Steps ABA does not yet provide ABA therapy in Maryland. Enrollment is in progress — join the Maryland interest list to be notified when enrollment opens. Call (571) 866-0640 or email mchoudhary@modernstepsaba.com.'
      );
    }
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <span className="inline-block bg-navy text-white text-sm font-semibold px-3 py-1 rounded-full">
            Coming soon to Maryland
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-navy mt-4">ABA Therapy in Maryland</h1>
          <p className="text-xl text-gray-700 mt-4">Enrollment in Progress</p>
          <p className="text-lg text-gray-700 mt-4 max-w-3xl">
            Modern Steps ABA does not yet provide ABA therapy services in Maryland. We&apos;re
            working toward serving families in Maryland — enrollment is in progress, and
            we&apos;re building our Maryland interest list now so families can be first to
            know when enrollment opens.
          </p>
          <div className="mt-6 bg-white border border-navy/20 rounded-lg p-4 max-w-3xl">
            <p className="text-gray-800">
              <strong>Please note:</strong> Services are not yet available in Maryland. We are
              completing the steps needed to serve families there, including Maryland
              licensure, before we can enroll families or begin services.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href={PHONE_HREF} className="bg-navy text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy/90 transition-colors">
              Call {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_HREF} className="bg-white text-navy border border-navy px-6 py-3 rounded-lg font-semibold hover:bg-cream transition-colors">
              Email {EMAIL}
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-navy mb-6">What Families Can Expect When We Launch</h2>
        <p className="text-lg text-gray-700 mb-6 max-w-3xl">
          When we launch in Maryland, families can expect the same care model we provide in
          Virginia — in-home ABA therapy, led by a Board Certified Behavior Analyst (BCBA),
          for children primarily ages 2–16, serving clients up to 21, with sessions
          Monday–Friday, 8:00 AM–6:00 PM ET.
        </p>
        <ul className="grid md:grid-cols-2 gap-4 max-w-4xl">
          <li className="bg-cream p-4 rounded-lg">
            <strong>In-home ABA therapy</strong> — therapy delivered in your home, where skills are used every day.
          </li>
          <li className="bg-cream p-4 rounded-lg">
            <strong>Ages 2–16, serving up to 21</strong> — early intervention through teen and young-adult support.
          </li>
          <li className="bg-cream p-4 rounded-lg">
            <strong>BCBA-led care</strong> — individualized plans designed and supervised by a Board Certified Behavior Analyst.
          </li>
          <li className="bg-cream p-4 rounded-lg">
            <strong>Monday–Friday, 8:00 AM–6:00 PM ET</strong> — weekday sessions that fit family life.
          </li>
        </ul>
      </section>

      <section className="bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-navy mb-6">Join the Maryland Interest List</h2>
          <p className="text-lg text-gray-700 mb-6 max-w-3xl">
            There is no enrollment form for Maryland yet. To join the Maryland interest list,
            call us at {PHONE_DISPLAY} or email {EMAIL} and let us know you would like to be
            notified when enrollment opens. We will contact you as soon as we can enroll
            Maryland families.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href={PHONE_HREF} className="bg-navy text-white px-6 py-3 rounded-lg font-semibold hover:bg-navy/90 transition-colors">
              Join the Maryland interest list — Call {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_HREF} className="bg-white text-navy border border-navy px-6 py-3 rounded-lg font-semibold hover:bg-cream transition-colors">
              Email {EMAIL}
            </a>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-navy mb-6">Where in Maryland?</h2>
        <p className="text-lg text-gray-700 max-w-3xl">
          We have not announced specific Maryland service areas yet. When you join the interest
          list, tell us where you are located — it helps us plan where to launch first.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-navy mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-xl font-semibold text-navy">{faq.question}</h3>
              <p className="text-gray-700 mt-2">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Looking for ABA Therapy in Virginia?</h2>
          <p className="text-lg mb-8">We are enrolling now in Virginia with no waitlist.</p>
          <Link to="/aba-therapy-northern-virginia" className="bg-white text-navy px-8 py-3 rounded-lg font-semibold hover:bg-cream transition-colors inline-block">
            ABA Therapy in Northern Virginia
          </Link>
        </div>
      </section>
    </div>
  );
}

