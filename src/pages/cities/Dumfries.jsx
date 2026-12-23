import { useEffect } from 'react';
import CityLayout from '../../components/CityLayout';

export default function Dumfries() {
  useEffect(() => {
    document.title = 'ABA Therapy in Dumfries, VA | Modern Steps ABA';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'In-home ABA therapy in Dumfries, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.');
    }
  }, []);

  return (
    <CityLayout
      city="Dumfries"
      title="ABA Therapy in Dumfries, VA"
      subtitle="In-home ABA therapy for children with autism — delivered in your home, built around your family's day, with no waitlist."
      intro={[
        'Dumfries is a small town with a long history where Route 1 and I-95 meet the Quantico corridor — and where families often find that the nearest help for a child with autism is a long drive away. Modern Steps ABA brings therapy to you instead: our BCBAs and RBTs come to your home in Dumfries, so your child learns in the place where everyday life actually happens.',
        'We serve families throughout Dumfries and the surrounding Prince William County communities — from the streets near the town center to the neighborhoods along Route 1, Triangle, and the Quantico area. Sessions fit around school and work, including after-school hours, with the latest in-home session start typically 5pm.',
        'Getting started is simple: call (571) 866-0640 or book a free consultation. There is no waitlist, and we accept most Medicaid and commercial insurances. If you live in Dumfries, or just over the line in Triangle or Quantico, you can start now — not months from now.',
      ]}
      sections={[
        {
          heading: 'In-Home ABA Therapy in Dumfries',
          body: 'In-home ABA works best when it fits into real life, and that is exactly what it does in Dumfries. Your child\'s BCBA builds a plan around the skills that matter most at home — communication, daily routines, play, and independence — and your RBT works on those skills with your child where they actually use them: at the kitchen table, in the backyard, and getting ready for school in the morning.',
          bullets: [
            'BCBA-led care: a Board Certified Behavior Analyst designs and supervises your child\'s plan',
            'Therapy at home: sessions take place in your house, not in a clinic waiting room',
            'Skills that transfer: we practice routines in the rooms and moments where your child needs them',
            'Parent coaching included: you learn the same strategies your team uses, so progress keeps going between sessions',
          ],
        },
        {
          heading: 'How In-Home ABA Works for Dumfries Families',
          body: 'Every family starts with a conversation and an assessment. Your BCBA meets your child, talks with you about what a good day looks like, and writes a plan with clear, measurable goals. Then your RBT comes to your home on a regular schedule and works through that plan one small step at a time — through play, through routines, and through the moments that usually cause the most friction, like transitions, mealtimes, and bedtime.',
          bullets: [
            'Free consultation to talk through your child\'s needs and your questions',
            'Assessment by a BCBA, in your home, at a time that works for your family',
            'A written plan with goals you can see and track',
            'Regular sessions with an RBT, supervised and adjusted by your BCBA',
            'Ongoing updates for you, so you always know what your child is working on and how it is going',
          ],
        },
        {
          heading: 'Getting Started in Dumfries',
          body: 'You do not need a referral to call us, and you do not need to wait. Because there is no waitlist, most Dumfries families can move from the first call to an assessment quickly. Call (571) 866-0640 or book a free consultation online, and we will walk you through insurance, scheduling, and what to expect at the first visit.',
          bullets: [
            'No waitlist — start the process as soon as you are ready',
            'We accept most Medicaid and commercial insurances',
            'Primarily ages 2-16, serving up to 21',
            'After-school availability, with the latest in-home session start typically 5pm',
          ],
        },
        {
          heading: 'Why Families in Dumfries Choose Modern Steps ABA',
          body: 'Dumfries families choose us because we come to them — and because we stay practical. We do not ask you to rearrange your life around therapy. We build therapy around your life: your home, your routines, your child\'s interests, and the skills that will make the biggest difference for your family this year. That is what in-home ABA is for, and it is what we do across Prince William County every weekday.',
        },
      ]}
      areas={['Dumfries', 'Triangle', 'Quantico', 'Montclair', 'Woodbridge', 'Lake Ridge', 'Dale City', 'Stafford']}
      faqs={[
        {
          q: 'Do you provide ABA therapy in Dumfries, VA?',
          a: 'Yes. Modern Steps ABA provides in-home ABA therapy throughout Dumfries and nearby Prince William County communities, including Triangle, Quantico, Montclair, and Woodbridge. Sessions take place in your home, and there is no waitlist.',
        },
        {
          q: 'What ages do you serve in Dumfries?',
          a: 'We primarily serve children ages 2-16, serving up to 21. If your child is within that range and you live in or near Dumfries, call (571) 866-0640 to talk through whether in-home ABA is a good fit.',
        },
        {
          q: 'What does an in-home ABA session look like?',
          a: 'An RBT comes to your home and works with your child through play and everyday routines, following a plan written by your BCBA. Sessions focus on goals like communication, following directions, daily living skills, and play — and they end with a quick update for you on what your child practiced and how it went.',
        },
        {
          q: 'What time can sessions start in Dumfries?',
          a: 'Our office hours are Monday through Friday, 8am-6pm, and the latest in-home session start is typically 5pm, so after-school sessions are available. Call (571) 866-0640 and we will find a schedule that fits your family.',
        },
        {
          q: 'Do you accept insurance for ABA therapy in Dumfries?',
          a: 'Yes — we accept most Medicaid and commercial insurances. Call (571) 866-0640 and we can help you check your coverage and explain the next steps.',
        },
        {
          q: 'How do we get started with ABA therapy in Dumfries?',
          a: 'Call (571) 866-0640 or book a free consultation. We will talk through your child\'s needs, schedule an assessment with a BCBA, and build a plan from there. There is no waitlist, so you can get moving right away.',
        },
      ]}
      nearby={[
        { label: 'Woodbridge', to: '/aba-therapy-woodbridge-va' },
        { label: 'Stafford', to: '/aba-therapy-stafford-va' },
        { label: 'Garrisonville', to: '/aba-therapy-garrisonville-va' },
        { label: 'Dale City', to: '/aba-therapy-dale-city-va' },
        { label: 'Montclair', to: '/aba-therapy-montclair-va' },
        { label: 'Manassas', to: '/aba-therapy-manassas-va' },
        { label: 'Fredericksburg', to: '/aba-therapy-fredericksburg-va' },
        { label: 'Springfield', to: '/aba-therapy-springfield-va' },
        { label: 'Fairfax', to: '/aba-therapy-fairfax-va' },
        { label: 'Alexandria', to: '/aba-therapy-alexandria-va' },
        { label: 'Arlington', to: '/aba-therapy-arlington-va' },
        { label: 'Northern Virginia', to: '/aba-therapy-northern-virginia' },
        { label: 'Richmond', to: '/aba-therapy-richmond-va' },
        { label: 'Chesterfield', to: '/aba-therapy-chesterfield-va' },
        { label: 'Midlothian', to: '/aba-therapy-midlothian-va' },
        { label: 'Henrico', to: '/aba-therapy-henrico-va' },
      ]}
    />
  );
}
