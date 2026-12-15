import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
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
      `Call us at ${PHONE_DISPLAY} or email ${EMAIL} and let us know you would like to join the Maryland interest list. We will notify you when enrollment opens.`,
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
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-28 pb-16">
      <div className="container-custom mx-auto px-4 max-w-4xl">
        <span className="inline-block bg-[#f5f0e8] text-[#5a7a6e] text-sm font-semibold px-3 py-1 rounded-full mb-4">
          Coming soon to Maryland
        </span>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">ABA Therapy in Maryland</h1>
        <p className="text-xl font-semibold text-gray-800 mb-4">Enrollment in Progress</p>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          Modern Steps ABA does not yet provide ABA therapy services in Maryland. We&apos;re
          working toward serving families in Maryland — enrollment is in progress, and
          we&apos;re building our Maryland interest list now so families can be first to
          know when enrollment opens.
        </p>
        <div className="bg-[#f5f0e8] rounded-2xl p-6 mb-10">
          <p className="text-slate-600 leading-relaxed">
            <strong className="text-gray-800">Please note:</strong> Services are not yet
            available in Maryland. We are completing the steps needed to serve families
            there, including Maryland licensure, before we can enroll families or begin
            services.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">What Families Can Expect When We Launch</h2>
          <p className="text-slate-600 mb-4 leading-relaxed">
            When we launch in Maryland, families can expect the same care model we provide
            in Virginia — in-home ABA therapy, led by a Board Certified Behavior Analyst
            (BCBA), for children primarily ages 2–16, serving clients up to 21, with
            sessions Mon-Fri 8am-6pm.
          </p>
          <ul className="list-disc list-inside space-y-2 text-slate-600">
            <li>
              <strong className="text-gray-800">In-home ABA therapy</strong> — therapy
              delivered in your home, where skills are used every day.
            </li>
            <li>
              <strong className="text-gray-800">Ages 2–16, serving up to 21</strong> — early
              intervention through teen and young-adult support.
            </li>
            <li>
              <strong className="text-gray-800">BCBA-led care</strong> — individualized plans
              designed and supervised by a Board Certified Behavior Analyst.
            </li>
            <li>
              <strong className="text-gray-800">Mon-Fri 8am-6pm</strong> — weekday sessions
              that fit family life.
            </li>
          </ul>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Where in Maryland?</h2>
          <p className="text-slate-600 leading-relaxed">
            We have not announced specific Maryland service areas yet. When you join the
            interest list, tell us where you are located — it helps us plan where to
            launch first.
          </p>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Common Questions</h2>
          {faqs.map((faq) => (
            <div key={faq.question} className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-1">{faq.question}</h3>
              <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 text-white text-center mb-10">
          <h2 className="text-2xl font-bold mb-4">Join the Maryland Interest List</h2>
          <p className="mb-6">
            There is no enrollment form for Maryland yet. Call us at {PHONE_DISPLAY} or
            email {EMAIL} and let us know you would like to be notified when enrollment
            opens.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={PHONE_HREF} className="bg-white text-primary font-semibold py-3 px-6 rounded-full hover:bg-gray-100 transition inline-flex items-center justify-center gap-2">
              <FaPhone /> Join the Maryland interest list — Call {PHONE_DISPLAY}
            </a>
            <a href={EMAIL_HREF} className="border-2 border-white text-white font-semibold py-3 px-6 rounded-full hover:bg-white hover:text-primary transition inline-flex items-center justify-center gap-2">
              <FaEnvelope /> Email {EMAIL}
            </a>
          </div>
        </div>

        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Looking for ABA Therapy in Virginia?</h2>
          <p className="text-slate-600 leading-relaxed">
            We are enrolling now in Virginia with no waitlist. See{' '}
            <Link to="/aba-therapy-northern-virginia" className="font-semibold text-[#5a7a6e] hover:underline">
              ABA therapy in Northern Virginia
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
