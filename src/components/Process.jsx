import { useState } from 'react';
import { EMAIL_HREF } from '../config/site.js';
import BookLink from './BookLink';
import SegmentedControl from './SegmentedControl';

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
      'Our BCBAs conduct a thorough evaluation to understand strengths and challenges and set a baseline for progress.',
  },
  {
    number: '03',
    title: 'Personalized Treatment Plan',
    description:
      'We write a therapy plan with specific, measurable goals for the individual\'s needs.',
  },
  {
    number: '04',
    title: 'Begin Therapy',
    description:
      'Therapy sessions begin. We monitor progress, give you regular updates, and adjust the plan as needed.',
  },
];

// Each step stands higher than the one before it.
const stairs = [
  'bg-mint lg:min-h-64',
  'bg-secondary-light lg:min-h-76',
  'bg-secondary lg:min-h-88',
  'bg-primary text-white lg:min-h-100',
];

const plans = [
  { value: 'medicaid', label: 'Medicaid' },
  { value: 'commercial', label: 'Commercial Insurance' },
];
const languages = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
];

// Text of the two process infographics, so screen readers and search
// engines get the same steps the pictures show. Keep in sync with the images.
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
    steps: [...sharedStart, ...sharedEnd],
  },
  {
    slug: 'commercial',
    plan: 'commercial',
    language: 'en',
    label: 'Commercial Insurance',
    steps: [
      ...sharedStart,
      ['Pre-authorization submitted', 'for the assessment (72 hours)'],
      ...sharedEnd,
    ],
  },
];

// Text of the two Spanish process infographics, so screen readers and search
// engines get the same steps the pictures show. Keep in sync with the images.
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
    label: 'Commercial Insurance (Español)',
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
      className="journey grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20"
    >
      <figcaption>
        <h3 className="text-2xl">{journey.label}</h3>
        <ol className="mt-4">
          {journey.steps.map(([title, detail], index) => (
            <li key={title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] border-t border-line py-3">
              <span className="font-heading font-semibold text-primary" aria-hidden="true">
                {index + 1}
              </span>
              <span>
                <span className="font-semibold">{title}</span>
                {detail ? `: ${detail}` : null}
              </span>
            </li>
          ))}
        </ol>
      </figcaption>
      <img
        src={`${file}.webp`}
        srcSet={spanish ? `${file}.webp 1152w` : `${file}-576.webp 576w, ${file}.webp 1152w`}
        sizes="(min-width: 640px) 400px, calc(100vw - 2.5rem)"
        width="1152"
        height="2048"
        alt={
          journey.alt ??
          `${journey.label} process: your journey to starting ABA therapy, in ${journey.steps.length} steps`
        }
        className="h-auto w-full max-w-100"
        loading="lazy"
        decoding="async"
      />
    </figure>
  );
}

export default function Process() {
  const [plan, setPlan] = useState('medicaid');
  const [language, setLanguage] = useState('en');

  return (
    <section id="process" className="section-padding bg-cream">
      <div className="container-custom">
        <h2>Getting Started is Easy</h2>
        <p className="lead mt-4 max-w-2xl text-muted">
          We&apos;ve simplified the process to help you get the support you need
          as quickly as possible.
        </p>

        <ol className="mt-10 grid items-end sm:grid-cols-2 lg:mt-0 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.number}
              className={`p-6 sm:h-full lg:h-auto lg:p-7 ${stairs[index]}`}
            >
              <span className="block font-heading text-4xl font-semibold leading-none">{step.number}</span>
              <h3 className="mt-5 mb-2">{step.title}</h3>
              <p className="text-base leading-relaxed">{step.description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 md:mt-20">
          <div className="needs-js mb-8 flex flex-col items-start gap-3 sm:flex-row sm:gap-5">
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
