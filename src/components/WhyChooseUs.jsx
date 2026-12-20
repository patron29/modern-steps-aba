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
      'Every treatment plan is custom-designed based on thorough assessments and individual goals.',
  },
  {
    title: 'Flexible Scheduling',
    description:
      'Sessions run Monday to Friday, 8am-6pm, scheduled around your family - the latest session start time is typically 5pm.',
  },
  {
    title: 'In-Home Convenience',
    description:
      'Receive therapy in the comfort of your home, where skills are learned in the natural environment.',
  },
  {
    title: 'Family Involvement',
    description:
      'We believe in partnership. Parents and caregivers are integral to the therapy process.',
  },
  {
    title: 'Data-Driven Results',
    description:
      'We track progress meticulously, using data to continuously refine and improve treatment outcomes.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-padding bg-cream">
      <div className="container-custom grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2>The Modern Steps Difference</h2>
          <p className="mt-5 text-xl">
            We go above and beyond to provide exceptional ABA therapy services
            that make a real difference in the lives of our clients and their families.
          </p>
          <p className="mt-8 mb-4 text-xl font-bold">
            Ready to take the first step toward progress?
          </p>
          <BookLink />
        </div>

        <div className="divide-y divide-tan">
          {features.map((feature) => (
            <div key={feature.title} className="py-6 first:pt-0">
              <h3 className="mb-1">{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
