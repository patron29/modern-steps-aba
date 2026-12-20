import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF } from '../config/site.js';
import PageHeader from '../components/PageHeader';
import { usePageHead } from '../utils/usePageHead.js';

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
      `Call us at ${PHONE_DISPLAY} or email ${EMAIL} and let us know you would like to join the Maryland interest list. We will notify you when enrollment opens.`,
  },
  {
    question: 'I live in Virginia. Can I enroll now?',
    answer:
      'Yes. We are enrolling now in Virginia with no waitlist. Visit our Northern Virginia page to learn more about ABA therapy in Northern Virginia.',
  },
];

export default function Maryland() {
  usePageHead('/aba-therapy-maryland');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PageHeader heading="ABA Therapy in Maryland">
        <p className="font-bold">
          <span>Coming soon to Maryland</span>
        </p>
        <p className="font-bold">Enrollment in Progress</p>
        <p>
          Modern Steps ABA does not yet provide ABA therapy services in Maryland. We&apos;re
          working toward serving families in Maryland — enrollment is in progress, and
          we&apos;re building our Maryland interest list now so families can be first to
          know when enrollment opens.
        </p>
      </PageHeader>
      <div className="container-custom py-6">
        <div className="mt-8 bg-tan p-6 md:p-8">
          <p className="text-xl">
            <strong>Please note:</strong> Services are not yet
            available in Maryland. We are completing the steps needed to serve families
            there, including Maryland licensure, before we can enroll families or begin
            services.
          </p>
        </div>

        <section className="row">
          <h2>What Families Can Expect When We Launch</h2>
          <div className="space-y-4">
          <p>
            When we launch in Maryland, families can expect the same care model we provide
            in Virginia — in-home ABA therapy, led by a Board Certified Behavior Analyst
            (BCBA), for children primarily ages 2–16, serving clients up to 21, with
            sessions Mon-Fri 8am-6pm.
          </p>
          <ul className="bullets">
            <li>
              <strong>In-home ABA therapy</strong> — therapy
              delivered in your home, where skills are used every day.
            </li>
            <li>
              <strong>Ages 2–16, serving up to 21</strong> — early
              intervention through teen and young-adult support.
            </li>
            <li>
              <strong>BCBA-led care</strong> — individualized plans
              designed and supervised by a Board Certified Behavior Analyst.
            </li>
            <li>
              <strong>Mon-Fri 8am-6pm</strong> — weekday sessions
              that fit family life.
            </li>
          </ul>
          </div>
        </section>

        <section className="row">
          <h2>Where in Maryland?</h2>
          <div className="space-y-4">
          <p>
            We have not announced specific Maryland service areas yet. When you join the
            interest list, tell us where you are located — it helps us plan where to
            launch first.
          </p>
          </div>
        </section>

        <section className="row">
          <h2>Common Questions</h2>
          <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="pb-3">
              <h3 className="mb-1">{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
          </div>
        </section>

        <div className="my-6 bg-tan p-6 md:p-12">
          <h2>Join the Maryland Interest List</h2>
          <p className="my-5 max-w-2xl break-words text-xl">
            There is no enrollment form for Maryland yet. Call us at {PHONE_DISPLAY} or
            email {EMAIL} and let us know you would like to be notified when enrollment
            opens.
          </p>
          <div className="flex flex-col items-start gap-3">
            <a href={PHONE_HREF} className="btn-primary">
              <FaPhone aria-hidden="true" className="shrink-0" /> Join the Maryland interest list — Call {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_HREF} className="btn-outline text-primary wrap-anywhere">
              <FaEnvelope aria-hidden="true" className="shrink-0" /> Email {EMAIL}
            </a>
          </div>
        </div>

        <section className="row">
          <h2>Looking for ABA Therapy in Virginia?</h2>
          <div className="space-y-4">
          <p>
            We are enrolling now in Virginia with no waitlist. See{' '}
            <Link to="/aba-therapy-northern-virginia" className="link">
              ABA therapy in Northern Virginia
            </Link>
            .
          </p>
          </div>
        </section>
      </div>
    </>
  );
}
