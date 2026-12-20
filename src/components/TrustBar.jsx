const items = [
  {
    title: 'BCBA-Led Care',
    text: 'Every plan is designed and supervised by a Board Certified Behavior Analyst.',
  },
  {
    title: 'Free Insurance Verification',
    text: 'We verify your coverage with you before you commit to anything.',
  },
  {
    title: 'In-Home Across Virginia',
    text: 'Therapy at home, where your child learns and uses new skills every day.',
  },
  {
    title: 'No Waitlist',
    text: 'Now enrolling - start with a free consultation, Mon-Fri 8am-6pm.',
  },
  {
    title: 'Licensed & Insured',
    text: 'Licensed in Virginia and fully insured for in-home services.',
  },
  {
    title: 'Background-Checked Staff',
    text: 'Every team member is background-checked before entering your home.',
  },
];

export default function TrustBar() {
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-custom grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.title}>
            <h3 className="mb-1 text-primary">{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
