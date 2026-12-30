import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import { PHONE_DISPLAY, PHONE_HREF, EMAIL, EMAIL_HREF } from '../config/site.js';
import PageHeader from '../components/PageHeader';
import { CommonQuestions } from '../components/TextSections';
import { usePageHead } from '../utils/usePageHead.js';

const faqs = [
  {
    question: 'Is Modern Steps ABA currently providing ABA therapy in Maryland?',
    answer:
      'No, not yet. Services are not yet available in Maryland. Enrollment is in progress, and we are working toward serving families in Maryland. Join the Maryland interest list below and we will notify you as soon as enrollment opens.',
  },
  {
    question: 'When will enrollment open in Maryland?',
    answer:
      'We do not have an opening date yet. We are completing the steps needed to serve families in Maryland, including Maryland licensure, before we can enroll families or begin services. Join the interest list and we will let you know as soon as enrollment opens.',
  },
  {
    question: 'What ages will you serve in Maryland?',
    answer:
      'We plan to serve primarily ages 2–16, serving clients up to 21, the same age range we serve in Virginia.',
  },
  {
    question: 'Will ABA therapy in Maryland be in-home?',
    answer:
      'Yes. When we launch in Maryland, we plan to offer in-home ABA therapy, delivered in your home, as we do in Virginia.',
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
    <div className="pt-18 lg:pt-20">
      <PageHeader heading="ABA Therapy in Maryland">
        <p className="font-semibold text-ink">Coming soon to Maryland</p>
        <p className="font-semibold text-ink">Enrollment in Progress</p>
        <p>
          Modern Steps ABA does not yet provide ABA therapy services in Maryland. We&apos;re
          working toward serving families in Maryland. Enrollment is in progress, and
          we&apos;re building our Maryland interest list now so families can be first to
          know when enrollment opens.
        </p>
        <p className="text-ink">
          <strong>Please note:</strong> Services are not yet
          available in Maryland. We are completing the steps needed to serve families
          there, including Maryland licensure, before we can enroll families or begin
          services.
        </p>
      </PageHeader>

      <div className="container-custom py-6">
        <section className="row">
          <h2>What Families Can Expect When We Launch</h2>
          <div className="space-y-5">
            <p>
              When we launch in Maryland, families can expect the same care model we provide
              in Virginia: in-home ABA therapy, led by a Board Certified Behavior Analyst
              (BCBA), for children primarily ages 2–16, serving clients up to 21, with
              sessions Mon-Fri 8am-6pm.
            </p>
            <ul className="bullets">
              <li>
                <strong>In-home ABA therapy</strong>: therapy
                delivered in your home, where skills are used every day.
              </li>
              <li>
                <strong>Ages 2–16, serving up to 21</strong>: early
                intervention through teen and young-adult support.
              </li>
              <li>
                <strong>BCBA-led care</strong>: individualized plans
                designed and supervised by a Board Certified Behavior Analyst.
              </li>
              <li>
                <strong>Mon-Fri 8am-6pm</strong>: weekday sessions
                that fit family life.
              </li>
            </ul>
          </div>
        </section>

        <section className="row">
          <h2>Where in Maryland?</h2>
          <p>
            We have not announced specific Maryland service areas yet. When you join the
            interest list, tell us where you are located. It helps us plan where to
            launch first.
          </p>
        </section>

        <CommonQuestions faqs={faqs.map(({ question, answer }) => ({ q: question, a: answer }))} />

        <section className="row">
          <h2>Looking for ABA Therapy in Virginia?</h2>
          <p>
            We are enrolling now in Virginia with no waitlist. See{' '}
            <Link to="/aba-therapy-northern-virginia" className="link">
              ABA therapy in Northern Virginia
            </Link>
            .
          </p>
        </section>
      </div>

      <section className="bg-mint py-14 md:py-20">
        <div className="container-custom">
          <h2>Join the Maryland Interest List</h2>
          <p className="lead mt-4 max-w-2xl">
            There is no enrollment form for Maryland yet. Call us at {PHONE_DISPLAY} or
            email {EMAIL} and let us know you would like to be notified when enrollment
            opens.
          </p>
          <div className="mt-8 flex flex-col gap-3 lg:flex-row">
            <a href={PHONE_HREF} className="btn-primary">
              <FaPhone aria-hidden="true" className="shrink-0" /> Join the Maryland interest list: call {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_HREF} className="btn-outline text-primary">
              <FaEnvelope aria-hidden="true" className="shrink-0" />
              <span className="min-w-0 [overflow-wrap:anywhere]">Email {EMAIL}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
