import { EMAIL_HREF } from '../config/site.js';
import BookLink from './BookLink';

const steps = [
  {
    number: '01',
    title: 'Free Consultation',
    description:
      'Call us or book a free consultation through our scheduling link. We\'ll discuss your needs, answer questions, and explain our services.',
  },
  {
    number: '02',
    title: 'Comprehensive Assessment',
    description:
      'Our BCBAs conduct a thorough evaluation to understand strengths, challenges, and create a baseline for progress.',
  },
  {
    number: '03',
    title: 'Personalized Treatment Plan',
    description:
      'We develop a customized therapy plan with specific, measurable goals tailored to the individual\'s unique needs.',
  },
  {
    number: '04',
    title: 'Begin Therapy',
    description:
      'Therapy sessions begin with ongoing monitoring, regular updates, and adjustments to maximize progress.',
  },
];

export default function Process() {
  return (
    <section id="process" className="section-padding">
      <div className="container-custom">
        <h2>Getting Started is Easy</h2>
        <p className="mt-4 max-w-2xl text-xl">
          We&apos;ve simplified the process to help you get the support you need
          as quickly as possible.
        </p>

        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <li key={step.number}>
              <span className="block text-6xl font-extrabold leading-none text-primary">{step.number}</span>
              <h3 className="mt-4 mb-2">{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>

        <p className="mt-14 mb-4 text-xl font-bold">Ready to begin your journey?</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <BookLink />
          <a href={EMAIL_HREF} className="btn-outline text-primary">
            Email Us
          </a>
        </div>
      </div>
    </section>
  );
}
