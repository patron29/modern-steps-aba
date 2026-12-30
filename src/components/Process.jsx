import { useState } from 'react';
import { EMAIL_HREF } from '../config/site.js';
import BookLink from './BookLink';
import SegmentedControl from './SegmentedControl';

const firstStep = {
  title: 'Free Consultation',
  description:
    'Call us or book a free consultation through our scheduling link. We\'ll discuss your needs, answer questions, and explain our services.',
};
const nextSteps = [
  {
    title: 'Comprehensive Assessment',
    description:
      'Our BCBAs conduct a thorough evaluation to understand strengths and challenges and set a baseline for progress.',
  },
  {
    title: 'Personalized Treatment Plan',
    description:
      'We write a therapy plan with specific, measurable goals for the individual\'s needs.',
  },
  {
    title: 'Begin Therapy',
    description:
      'Therapy sessions begin. We monitor progress, give you regular updates, and adjust the plan as needed.',
  },
];

const plans = [
  { value: 'medicaid', label: 'Medicaid' },
  { value: 'commercial', label: 'Commercial Insurance' },
];
const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
];

// The steps in the process pictures as text, for screen readers and search
// engines. It is not visible on the page. Keep in sync with the pictures.
const sharedStart = [
  ['Intake phone call', 'we learn what you\'d like to address and gather background information (10 minutes)'],
  ['Send your documents', 'diagnostic reports and insurance cards'],
  ['Insurance verified', 'within 48 hours'],
];
const sharedEnd = [
  ['BCBA reaches out', 'to schedule your assessment'],
  ['In-home assessment', 'parent interview and observation of your child (usually 2 hours)'],
  ['Report writing', 'typically 2 weeks'],
  ['Report sent to insurance', 'for approval (2 weeks)'],
  ['Insurance approval', ''],
  ['Team briefing', 'technician and BCBA briefed on your child\'s case (48 hours)'],
  ['Services begin', 'your technician starts coming to your home'],
];

const journeys = [
  {
    slug: 'medicaid',
    plan: 'medicaid',
    language: 'en',
    label: 'Medicaid',
    alt: 'Medicaid process: your journey to starting ABA therapy',
    steps: [...sharedStart, ...sharedEnd],
  },
  {
    slug: 'commercial',
    plan: 'commercial',
    language: 'en',
    label: 'Commercial Insurance',
    alt: 'Commercial Insurance process: your journey to starting ABA therapy',
    steps: [
      ...sharedStart,
      ['Pre-authorization submitted', 'for the assessment (72 hours)'],
      ...sharedEnd,
    ],
  },
];

const sharedStartEs = [
  ['Llamada telefónica inicial', 'conocemos lo que deseas abordar y recopilamos información de antecedentes (10 minutos)'],
  ['Envía tus documentos', 'informes de diagnóstico y tarjetas del seguro'],
  ['Seguro verificado', 'dentro de 48 horas'],
];
const sharedEndEs = [
  ['La BCBA te contacta', 'para programar tu evaluación'],
  ['Evaluación en el hogar', 'entrevista con los padres y observación de tu hijo (generalmente 2 horas)'],
  ['Redacción del informe', 'generalmente 2 semanas'],
  ['Informe enviado al seguro', 'para su aprobación (2 semanas)'],
  ['Aprobación del seguro', ''],
  ['Reunión informativa del equipo', 'el técnico y la BCBA reciben información sobre el caso de tu hijo (48 horas)'],
  ['Comienzan los servicios', 'tu técnico comienza a visitar tu hogar'],
];

const spanishJourneys = [
  {
    slug: 'medicaid-spanish',
    plan: 'medicaid',
    language: 'es',
    label: 'Medicaid (Español)',
    alt: 'Proceso de Medicaid: tu camino para comenzar la terapia ABA',
    steps: [...sharedStartEs, ...sharedEndEs],
  },
  {
    slug: 'commercial-spanish',
    plan: 'commercial',
    language: 'es',
    label: 'Seguro comercial (Español)',
    alt: 'Proceso de seguro comercial: tu camino para comenzar la terapia ABA',
    steps: [
      ...sharedStartEs,
      ['Preautorización enviada', 'para la evaluación (72 horas)'],
      ...sharedEndEs,
    ],
  },
];

function Journey({ journey, hidden }) {
  const spanish = journey.language === 'es';
  const file = `/images/process-${journey.slug}`;
  return (
    <figure
      hidden={hidden}
      lang={spanish ? 'es' : undefined}
      className="journey relative mx-auto max-w-xl"
    >
      <img
        src={`${file}.webp`}
        srcSet={spanish ? `${file}.webp 1152w` : `${file}-576.webp 576w, ${file}.webp 1152w`}
        sizes="(min-width: 640px) 576px, calc(100vw - 2.5rem)"
        width="1152"
        height="2048"
        alt={journey.alt}
        className="h-auto w-full"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="sr-only">
        <h3>{journey.label}</h3>
        <ol>
          {journey.steps.map(([title, detail]) => (
            <li key={title}>{detail ? `${title}: ${detail}` : title}</li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

export default function Process() {
  const [plan, setPlan] = useState('medicaid');
  const [language, setLanguage] = useState('en');

  return (
    // The team section below is white too, so its top space is enough on wide screens.
    <section id="process" className="section-padding md:pb-0">
      <div className="container-custom">
        <h2>Getting Started is Easy</h2>
        <p className="lead mt-4 max-w-2xl text-muted">
          We&apos;ve simplified the process to help you get the support you need
          as quickly as possible.
        </p>

        {/* The call comes first and is what a parent does here, so it leads. The
            rest follows as text, in order and without numbers. */}
        <ol className="mt-10 grid gap-x-16 lg:mt-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-[auto_auto_auto] xl:gap-x-24">
          <li className="mb-10 flex flex-col items-start justify-center bg-primary p-7 text-white sm:p-10 lg:row-span-3 lg:mb-0 lg:p-14">
            <h3 className="mb-5 text-4xl leading-none md:text-5xl">{firstStep.title}</h3>
            <p className="text-lg leading-relaxed md:text-xl">{firstStep.description}</p>
            <BookLink className="btn-light mt-8" />
          </li>
          {nextSteps.map((step) => (
            <li key={step.title} className="mb-8 last:mb-0 lg:mb-10">
              <h3 className="mb-1.5 text-2xl text-primary">{step.title}</h3>
              <p className="text-lg">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 md:mt-20">
          <div className="needs-js mb-8 flex flex-col items-start gap-3 sm:flex-row sm:justify-center sm:gap-5">
            <SegmentedControl label="Insurance" options={plans} value={plan} onValueChange={setPlan} />
            <SegmentedControl label="Language" options={languages} value={language} onValueChange={setLanguage} />
          </div>
          {[...journeys, ...spanishJourneys].map((journey) => (
            <Journey
              key={journey.slug}
              journey={journey}
              hidden={journey.plan !== plan || journey.language !== language}
            />
          ))}
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <p className="mb-4 text-xl font-semibold">Ready to get started?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <BookLink />
            <a href={EMAIL_HREF} className="btn-outline text-primary">
              Email Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
