import CityLayout from '../../components/CityLayout';
import { PHONE_DISPLAY } from '../../config/site.js';

export default function Montclair() {
  return (
    <CityLayout
      title="ABA Therapy in Montclair, VA | Modern Steps ABA"
      description={`In-home ABA therapy in Montclair, VA and Prince William County from Modern Steps ABA. BCBA-led, no waitlist, primarily ages 2-16, serving up to 21. Call ${PHONE_DISPLAY}.`}
      heading="ABA Therapy in Montclair, VA"
      intro={[
        'Montclair is one of Prince William County’s largest neighborhoods — a community of winding streets, townhomes, and single-family homes tucked between Woodbridge and Dumfries, just off Route 1 and I-95. Families here have the same need as everywhere else in the county: good ABA therapy for their child, close to home. Modern Steps ABA brings it to your door: our BCBAs and RBTs come to your home in Montclair, so your child learns in the place where everyday life actually happens.',
        'We serve families throughout Montclair and the surrounding Prince William County communities, from the neighborhoods around Montclair Elementary and the country club to the homes along Route 1, Lake Ridge, and Dumfries. Sessions fit around school and work, including after-school hours, with the latest in-home session start typically 5pm.',
        `Getting started is simple: call ${PHONE_DISPLAY} or book a free consultation. There is no waitlist, and we accept most Medicaid and commercial insurances. If you live in Montclair, or nearby in Woodbridge, Dumfries, or Lake Ridge, you can start now — not months from now.`,
      ]}
      sections={[
        {
          heading: 'In-Home ABA Therapy in Montclair',
          body: 'In-home ABA works best when it fits into real life, and that is exactly what it does in Montclair. Your child’s BCBA builds a plan around the skills that matter most at home — communication, daily routines, play, and independence — and your RBT works on those skills with your child where they actually use them: at the kitchen table, in the backyard, and getting ready for school in the morning.',
          bullets: [
            'BCBA-led care: a Board Certified Behavior Analyst designs and supervises your child’s plan',
            'Regular sessions with an RBT, supervised and adjusted by your BCBA',
            'Skills that transfer: we practice routines in the rooms and moments where your child needs them',
            'Parent coaching included: you learn the same strategies your team uses, so progress keeps going between sessions',
          ],
        },
        {
          heading: 'How In-Home ABA Works for Montclair Families',
          body: 'Every family starts with a conversation and an assessment. Your BCBA meets your child, talks with you about what a good day looks like, and writes a plan with clear, measurable goals. Then your RBT comes to your home on a regular schedule and works through that plan one small step at a time — through play, through routines, and through the moments that usually cause the most friction, like transitions, mealtimes, and bedtime.',
          bullets: [
            'A consultation to talk through your child’s needs and your questions',
            'Assessment by a BCBA, in your home, at a time that works for your family',
            'A written plan with goals you can see and track',
            'Regular sessions with an RBT, supervised and adjusted by your BCBA',
            'Ongoing updates for you, so you always know what your child is working on and how it is going',
          ],
        },
        {
          heading: 'Getting Started in Montclair',
          body: `You do not need a referral to call us, and you do not need to wait. Because there is no waitlist, most Montclair families can move from the first call to assessment quickly. Call ${PHONE_DISPLAY} or book a free consultation online, and we will walk you through insurance, scheduling, and what to expect at the first visit.`,
          bullets: [
            'No waitlist — start the process as soon as you are ready',
            'We accept most Medicaid and commercial insurances',
            'Sessions in your home, with no travel to a clinic and no waiting rooms',
            'After-school availability, with the latest in-home session start typically 5pm',
          ],
        },
        {
          heading: 'Why Families in Montclair Choose Modern Steps ABA',
          body: 'Montclair families choose us because we come to them — and because we stay practical. We do not ask you to rearrange your life around therapy. We build therapy around your life: your home, your routines, your child’s interests, and the skills that will make the biggest difference for your family this year. That is what in-home ABA is for, and it is what we do across Prince William County every weekday.',
        },
      ]}
      areas={['Montclair', 'Woodbridge', 'Dumfries', 'Lake Ridge', 'Dale City', 'Triangle', 'Quantico', 'Occoquan']}
      faqs={[
        {
          q: 'Do you provide ABA therapy in Montclair, VA?',
          a: 'Yes. Modern Steps ABA provides in-home ABA therapy throughout Montclair and nearby Prince William County communities, including Woodbridge, Dumfries, Lake Ridge, and Dale City. Sessions take place in your home, and there is no waitlist.',
        },
        {
          q: 'What ages do you serve in Montclair?',
          a: `We primarily serve children ages 2-16, serving up to 21. If your child is within that range and you live in or near Montclair, call ${PHONE_DISPLAY} to talk through whether in-home ABA is a good fit.`,
        },
        {
          q: 'What does an in-home ABA session look like?',
          a: 'An RBT comes to your home and works with your child through play and everyday routines, following a plan written by your BCBA. Sessions focus on goals like communication, following directions, daily living skills, and play — and they end with a quick update for you on what your child practiced and how it went.',
        },
        {
          q: 'What time can sessions start in Montclair?',
          a: `Our office hours are Monday to Friday, 8am-6pm, and the latest in-home session start is typically 5pm, so after-school sessions are available. Call ${PHONE_DISPLAY} and we will find a schedule that fits your family.`,
        },
        {
          q: 'Do you accept insurance for ABA therapy in Montclair?',
          a: `Yes — we accept most Medicaid and commercial insurances. Call ${PHONE_DISPLAY} and we can help you check your coverage and explain the next steps.`,
        },
        {
          q: 'How do we get started with ABA therapy in Montclair?',
          a: `Call ${PHONE_DISPLAY} or book a free consultation. We will talk through your child’s needs, schedule an assessment with a BCBA, and build a plan from there. There is no waitlist, so you can get moving right away.`,
        },
      ]}
      nearby={[
        { name: 'Woodbridge', href: '/aba-therapy-woodbridge-va' },
        { name: 'Dumfries', href: '/aba-therapy-dumfries-va' },
        { name: 'Stafford', href: '/aba-therapy-stafford-va' },
        { name: 'Garrisonville', href: '/aba-therapy-garrisonville-va' },
        { name: 'Dale City', href: '/aba-therapy-dale-city-va' },
        { name: 'Manassas', href: '/aba-therapy-manassas-va' },
        { name: 'Fredericksburg', href: '/aba-therapy-fredericksburg-va' },
        { name: 'Springfield', href: '/aba-therapy-springfield-va' },
        { name: 'Fairfax', href: '/aba-therapy-fairfax-va' },
        { name: 'Alexandria', href: '/aba-therapy-alexandria-va' },
        { name: 'Arlington', href: '/aba-therapy-arlington-va' },
        { name: 'Northern Virginia', href: '/aba-therapy-northern-virginia' },
        { name: 'Richmond', href: '/aba-therapy-richmond-va' },
        { name: 'Chesterfield', href: '/aba-therapy-chesterfield-va' },
        { name: 'Midlothian', href: '/aba-therapy-midlothian-va' },
        { name: 'Henrico', href: '/aba-therapy-henrico-va' },
      ]}
    />
  );
}
