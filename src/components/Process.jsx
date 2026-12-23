import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaPhoneAlt, FaClipboardCheck, FaFileAlt, FaPlay, FaCalendarAlt } from 'react-icons/fa';
import { CALENDLY_URL, EMAIL_HREF } from '../config/site.js';

const steps = [
  {
    number: '01',
    icon: FaPhoneAlt,
    title: 'Free Consultation',
    description:
      'Call us or book a free consultation through our scheduling link. We\'ll discuss your needs, answer questions, and explain our services.',
  },
  {
    number: '02',
    icon: FaClipboardCheck,
    title: 'Comprehensive Assessment',
    description:
      'Our BCBAs conduct a thorough evaluation to understand strengths, challenges, and create a baseline for progress.',
  },
  {
    number: '03',
    icon: FaFileAlt,
    title: 'Personalized Treatment Plan',
    description:
      'We develop a customized therapy plan with specific, measurable goals tailored to the individual\'s unique needs.',
  },
  {
    number: '04',
    icon: FaPlay,
    title: 'Begin Therapy',
    description:
      'Therapy sessions begin with ongoing monitoring, regular updates, and adjustments to maximize progress.',
  },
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
    label: 'Medicaid',
    steps: [...sharedStart, ...sharedEnd],
  },
  {
    slug: 'commercial',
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
    label: 'Medicaid (Español)',
    alt: 'Proceso de Medicaid: tu camino para comenzar la terapia ABA',
    stepsLabel: 'medicaid en español',
    steps: [...sharedStartEs, ...sharedEndEs],
  },
  {
    slug: 'commercial-spanish',
    label: 'Commercial Insurance (Español)',
    alt: 'Proceso de seguro comercial: tu camino para comenzar la terapia ABA',
    stepsLabel: 'commercial insurance en español',
    steps: [
      ...sharedStartEs,
      ['Preautorización enviada', 'para la evaluación (72 horas)'],
      ...sharedEndEs,
    ],
  },
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="section-padding" ref={ref}>
      <div className="container-custom mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">
            Getting Started is <span className="text-primary">Easy</span>
          </h2>
          <p className="text-slate-600 text-lg">
            We&apos;ve simplified the process to help you get the support you need
            as quickly as possible.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: '100%' } : {}}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="h-full gradient-primary"
            />
          </div>

          {/* Connection Line - Mobile */}
          <div className="md:hidden absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-slate-200 -z-10" />

          {/* Steps */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className="relative"
              >
                {/* Step Card */}
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow relative z-10">
                  {/* Number Badge */}
                  <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-lg mb-6 mx-auto lg:mx-0">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-4 mx-auto lg:mx-0">
                    <step.icon className="text-primary text-2xl" aria-hidden="true" />
                  </div>

                  <h3 className="font-bold text-xl mb-3 text-center lg:text-left">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed text-center lg:text-left">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 z-20">
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                      <span className="text-white text-lg">&rarr;</span>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Process Infographics */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {journeys.map((journey, index) => (
            <motion.figure
              key={journey.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
              className="max-w-md w-full mx-auto"
            >
              <h3 className="font-bold text-xl mb-4 text-center">{journey.label}</h3>
              <img
                src={`/images/process-${journey.slug}.webp`}
                srcSet={`/images/process-${journey.slug}-576.webp 576w, /images/process-${journey.slug}.webp 1152w`}
                sizes="(min-width: 768px) 448px, calc(100vw - 2rem)"
                width="1152"
                height="2048"
                alt={`${journey.label} process: your journey to starting ABA therapy, in ${journey.steps.length} steps`}
                className="rounded-2xl shadow-lg w-full h-auto"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="mt-4">
                <details className="bg-white rounded-xl shadow p-4 text-left">
                  <summary className="cursor-pointer font-semibold text-primary">
                    Read the {journey.label.toLowerCase()} steps as text
                  </summary>
                  <ol className="list-decimal pl-5 mt-3 space-y-2 text-slate-600 text-sm">
                    {journey.steps.map(([title, detail]) => (
                      <li key={title}>
                        <span className="font-semibold text-slate-800">{title}</span>
                        {detail ? `: ${detail}` : null}
                      </li>
                    ))}
                  </ol>
                </details>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Process Infographics (Español) */}
        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {spanishJourneys.map((journey, index) => (
            <motion.figure
              key={journey.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + index * 0.2 }}
              className="max-w-md w-full mx-auto"
            >
              <h3 className="font-bold text-xl mb-4 text-center">{journey.label}</h3>
              <img
                src={`/images/process-${journey.slug}.webp`}
                srcSet={`/images/process-${journey.slug}.webp 1152w`}
                sizes="(min-width: 768px) 448px, calc(100vw - 2rem)"
                width="1152"
                height="2048"
                alt={journey.alt}
                className="rounded-2xl shadow-lg w-full h-auto"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="mt-4">
                <details className="bg-white rounded-xl shadow p-4 text-left">
                  <summary className="cursor-pointer font-semibold text-primary">
                    Read the {journey.stepsLabel} steps as text
                  </summary>
                  <ol className="list-decimal pl-5 mt-3 space-y-2 text-slate-600 text-sm">
                    {journey.steps.map(([title, detail]) => (
                      <li key={title}>
                        <span className="font-semibold text-slate-800">{title}</span>
                        {detail ? `: ${detail}` : null}
                      </li>
                    ))}
                  </ol>
                </details>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="text-slate-600 mb-4">
            Ready to begin your journey?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center gap-2">
              <FaCalendarAlt />
              Book a Consultation
            </a>
            <a href={EMAIL_HREF} className="btn-outline">
              Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
