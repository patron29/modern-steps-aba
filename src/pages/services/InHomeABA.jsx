import ServiceLayout from '../../components/ServiceLayout';
import { PHONE_DISPLAY } from '../../config/site.js';

export default function InHomeABA() {
  return (
    <ServiceLayout
      title="In-Home ABA Therapy in Virginia | Modern Steps ABA"
      description={`In-home ABA therapy across Virginia from Modern Steps ABA. BCBA-led, evidence-based care at home, primarily ages 2-16, serving up to 21. No waitlist. Call ${PHONE_DISPLAY}.`}
      heading="In-Home ABA Therapy in Virginia"
      intro={[
        'Modern Steps ABA brings evidence-based ABA therapy to your home, where your child learns and uses new skills every day. A Board Certified Behavior Analyst (BCBA) designs an individualized plan for your child, and a trained behavior technician delivers one-on-one sessions in your home.',
        'We primarily serve ages 2-16 and serve clients up to age 21, with families across Virginia. There is no waitlist — reach out and we can get started.',
      ]}
      sections={[
        {
          heading: 'How In-Home ABA Works',
          bullets: [
            'Start with a free consultation to talk through your child\'s needs',
            'Your BCBA completes a Functional Behavior Assessment and builds an individualized treatment plan',
            'One-on-one sessions take place in your home, on a consistent weekly schedule',
            'Caregiver training is built into every plan, so progress continues between sessions',
            'The BCBA tracks progress, updates goals, and adjusts the plan as your child grows',
          ],
        },
        {
          heading: 'What an In-Home ABA Session Looks Like',
          body: 'A typical session is built around your child and your home. Your RBT arrives at the scheduled time and works with your child one-on-one, following the plan your BCBA wrote. Most of the work happens through play and everyday routines — the same moments where your child needs the skills most.',
          bullets: [
            'A quick check-in with you at the start, so the session fits how your child\'s day is going',
            'Play-based learning that practices communication, following directions, and play skills',
            'Practice with real routines: getting dressed, mealtimes, transitions, and bedtime',
            'Your BCBA reviews session notes and data, and adjusts the plan as your child progresses',
            'A short update for you at the end of each session, so you know what your child practiced and how it went',
          ],
        },
        {
          heading: 'Why Families Choose In-Home Therapy',
          bullets: [
            'Skills are learned in the environment where they are actually used — home routines, mealtimes, and play',
            'No travel, no waiting rooms, and no clinic schedule to work around',
            'Parents and siblings are part of the process, not watching from the sidelines',
            'Sessions run Monday to Friday, scheduled around your family — the latest session start time is typically 5pm',
          ],
        },
        {
          heading: 'Where We Provide In-Home ABA Therapy',
          body: `We provide in-home ABA therapy for families across Virginia — in Northern Virginia and the Richmond area. That includes Woodbridge, Manassas, Alexandria, Fairfax, Arlington, Springfield, Dale City, Fredericksburg, Stafford, Dumfries, and Garrisonville, as well as Richmond, Chesterfield, Midlothian, and Henrico. If you are not sure whether we come to your neighborhood, call ${PHONE_DISPLAY} and ask — there is no waitlist, so we can check right away.`,
          links: [
            { label: 'ABA Therapy in Dumfries, VA', to: '/aba-therapy-dumfries-va' },
            { label: 'ABA Therapy in Garrisonville, VA', to: '/aba-therapy-garrisonville-va' },
          ],
        },
        {
          heading: 'Who We Serve',
          body: 'We provide in-home ABA therapy for individuals with autism spectrum disorder and related developmental conditions across Virginia. We primarily serve ages 2-16 and serve clients up to age 21. We accept most Medicaid and commercial insurances — contact us and we will help you understand your coverage.',
        },
      ]}
      faqs={[
        {
          q: 'How do we get started?',
          a: `Book a free consultation or call ${PHONE_DISPLAY}. We will talk through your child's needs, complete an assessment, and build an individualized plan before regular sessions begin.`,
        },
        {
          q: 'Do you have a waitlist?',
          a: 'No. Modern Steps ABA is currently enrolling with no waitlist.',
        },
        {
          q: 'What ages do you serve?',
          a: 'We primarily serve ages 2-16 and serve clients up to age 21.',
        },
        {
          q: 'Do you accept insurance?',
          a: 'We accept most Medicaid and commercial insurances. Reach out and we will verify your specific coverage with you.',
        },
        {
          q: 'What does an in-home ABA session look like?',
          a: 'Your RBT comes to your home at the scheduled time and works with your child one-on-one, following a plan written by your BCBA. Sessions mix play-based learning with practice in everyday routines — communication, following directions, daily living skills, and play — and end with a short update for you. Sessions run Monday to Friday, and the latest session start time is typically 5pm.',
        },
        {
          q: 'How is in-home ABA different from center-based ABA?',
          a: 'In-home ABA happens in your house, so your child practices skills where they actually use them — at home, during routines, with the people they live with. Center-based ABA happens in a clinic, which suits some families and some goals. Neither is better for every child; it depends on your child\'s needs and your family\'s life. A free consultation can help you decide which setting fits.',
        },
        {
          q: 'Which areas do you serve for in-home ABA therapy?',
          a: `We serve families across Virginia, including Dumfries in Prince William County and Garrisonville in Stafford County, as well as Woodbridge, Stafford, Fredericksburg, Manassas, Alexandria, Fairfax, Arlington, Springfield, Dale City, Richmond, Chesterfield, Midlothian, and Henrico. Call ${PHONE_DISPLAY} to check your neighborhood — there is no waitlist.`,
        },
      ]}
    />
  );
}
