import BookLink from './BookLink';

const features = [
  {
    title: 'Experienced BCBAs',
    description:
      'Our team consists of highly trained, Board Certified Behavior Analysts with years of clinical experience.',
  },
  {
    title: 'Personalized Plans',
    description:
      'Every treatment plan is based on a thorough assessment and individual goals.',
  },
  {
    title: 'Flexible Scheduling',
    description:
      'Sessions run Monday to Friday, 8am-6pm, scheduled around your family - the latest session start time is typically 5pm.',
  },
  {
    title: 'In-Home Convenience',
    description:
      'Therapy happens in your home, so skills are learned in the natural environment.',
  },
  {
    title: 'Family Involvement',
    description:
      'Parents and caregivers are a core part of the therapy process.',
  },
  {
    title: 'Data-Driven Results',
    description:
      'We track progress closely and keep using the data to improve treatment outcomes.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-padding bg-primary text-white">
      <div className="container-custom grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <h2>The Modern Steps Difference</h2>
          <p className="lead mt-5">
            BCBA-led ABA therapy at home, with caregivers involved and progress tracked with data.
          </p>
          <p className="mt-10 mb-4 font-semibold">Ready to take the first step toward progress?</p>
          <BookLink className="btn-light" />
        </div>

        <div>
          {features.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-1 border-t border-white/25 py-6 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-8"
            >
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
