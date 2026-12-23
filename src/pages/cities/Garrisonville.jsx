import { useEffect } from 'react';
import CityLayout from '../../components/CityLayout';

export default function Garrisonville() {
  useEffect(() => {
    document.title = 'ABA Therapy in Garrisonville, VA | Modern Steps ABA';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'In-home ABA therapy in Garrisonville, VA — BCBA-led support for children ages 2-16 (up to 21) with autism, in your home, after school, with no waitlist. Call (571) 866-0640.');
    }
  }, []);

  return (
    <CityLayout
      city="Garrisonville"
      title="ABA Therapy in Garrisonville, VA"
      subtitle="In-home ABA therapy for children with autism — delivered in your home, built around your family's day, with no waitlist."
      intro={[
        'Garrisonville is a growing community in Stafford County, spread out along Route 17 and the I-95 corridor between Stafford and Fredericksburg. Families here often drive a long way for services — to a clinic, to an evaluation, to a session that ends just as the evening rush begins. Modern Steps ABA takes that drive out of the picture: our BCBAs and RBTs come to your home in Garrisonville, so therapy happens where your child lives, plays, and learns.',
        'We serve families across Garrisonville and the surrounding Stafford County neighborhoods — from the subdivisions off Garrisonville Road to Aquia Harbour, Ferry Farm, and the communities toward Stafford Courthouse and Falmouth. Sessions fit around school and work, including after-school hours, with the latest in-home session start typically 5pm.',
        'Getting started is simple: call (571) 866-0640 or book a free consultation. There is no waitlist, and we accept most Medicaid and commercial insurances. If you live in Garrisonville or nearby in Stafford County, you can start now — not months from now.',
      ]}
      sections={[
        {
          heading: 'In-Home ABA Therapy in Garrisonville',
          body: 'In-home ABA is a natural fit for a spread-out community like Garrisonville. Instead of loading the car, sitting in traffic on Route 17 or I-95, and trying to fit a clinic visit into an already full afternoon, your child\'s therapy happens at home — in the living room, at the kitchen table, in the yard. Your BCBA builds the plan around the skills that matter most for your family: communication, daily routines, play, and independence.',
          bullets: [
            'BCBA-led care: a Board Certified Behavior Analyst designs and supervises your child\'s plan',
            'Therapy at home: sessions take place in your house — no commute, no waiting room',
            'Skills that transfer: we practice routines in the rooms and moments where your child needs them',
            'Parent coaching included: you learn the same strategies your team uses, so progress keeps going between sessions',
          ],
        },
        {
          heading: 'How In-Home ABA Works for Garrisonville Families',
          body: 'Every family starts with a conversation and an assessment. Your BCBA meets your child at home, talks with you about what a good day looks like, and writes a plan with clear, measurable goals. Then your RBT comes to your home on a regular schedule and works through that plan one small step at a time — through play, through routines, and through the moments that usually cause the most friction, like transitions, mealtimes, and bedtime.',
          bullets: [
            'Free consultation to talk through your child\'s needs and your questions',
            'Assessment by a BCBA, in your home, at a time that works for your family',
            'A written plan with goals you can see and track',
            'Regular sessions with an RBT, supervised and adjusted by your BCBA',
            'Ongoing updates for you, so you always know what your child is working on and how it is going',
          ],
        },
        {
          heading: 'Getting Started in Garrisonville',
          body: 'You do not need a referral to call us, and you do not need to wait. Because there is no waitlist, most Garrisonville families can move from the first call to an assessment quickly. Call (571) 866-0640 or book a free consultation online, and we will walk you through insurance, scheduling, and what to expect at the first visit.',
          bullets: [
            'No waitlist — start the process as soon as you are ready',
            'We accept most Medicaid and commercial insurances',
            'Primarily ages 2-16, serving up to 21',
            'After-school availability, with the latest in-home session start typically 5pm',
          ],
        },
        {
          heading: 'Why Families in Garrisonville Choose Modern Steps ABA',
          body: 'Garrisonville families choose us because we come to them — and because we keep things practical. We do not ask you to rearrange your life around therapy, or to spend your afternoons on the road. We build therapy around your life: your home, your routines, your child\'s interests, and the skills that will make the biggest difference for your family this year. That is what in-home ABA is for, and it is what we do across Stafford County every weekday.',
        },
      ]}
      areas={['Garrisonville', 'Stafford', 'Aquia Harbour', 'Ferry Farm', 'Falmouth', 'Fredericksburg', 'White Oak', 'Dumfries']}
      faqs={[
        {
          q: 'Do you provide ABA therapy in Garrisonville, VA?',
          a: 'Yes. Modern Steps ABA provides in-home ABA therapy throughout Garrisonville and nearby Stafford County communities, including Stafford, Aquia Harbour, Ferry Farm, and Falmouth. Sessions take place in your home, and there is no waitlist.',
        },
        {
          q: 'What ages do you serve in Garrisonville?',
          a: 'We primarily serve children ages 2-16, serving up to 21. If your child is within that range and you live in or near Garrisonville, call (571) 866-0640 to talk through whether in-home ABA is a good fit.',
        },
        {
          q: 'What does an in-home ABA session look like?',
          a: 'An RBT comes to your home and works with your child through play and everyday routines, following a plan written by your BCBA. Sessions focus on goals like communication, following directions, daily living skills, and play — and they end with a quick update for you on what your child practiced and how it went.',
        },
        {
          q: 'What time can sessions start in Garrisonville?',
          a: 'Our office hours are Monday through Friday, 8am-6pm, and the latest in-home session start is typically 5pm, so after-school sessions are available. Call (571) 866-0640 and we will find a schedule that fits your family.',
        },
        {
          q: 'Do you accept insurance for ABA therapy in Garrisonville?',
          a: 'Yes — we accept most Medicaid and commercial insurances. Call (571) 866-0640 and we can help you check your coverage and explain the next steps.',
        },
        {
          q: 'How do we get started with ABA therapy in Garrisonville?',
          a: 'Call (571) 866-0640 or book a free consultation. We will talk through your child\'s needs, schedule an assessment with a BCBA, and build a plan from there. There is no waitlist, so you can get moving right away.',
        },
      ]}
      nearby={[
        { label: 'Dumfries', to: '/aba-therapy-dumfries-va' },
        { label: 'Stafford', to: '/aba-therapy-stafford-va' },
        { label: 'Woodbridge', to: '/aba-therapy-woodbridge-va' },
        { label: 'Fredericksburg', to: '/aba-therapy-fredericksburg-va' },
        { label: 'Dale City', to: '/aba-therapy-dale-city-va' },
        { label: 'Montclair', to: '/aba-therapy-montclair-va' },
        { label: 'Manassas', to: '/aba-therapy-manassas-va' },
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
