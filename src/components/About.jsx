const values = [
  {
    title: 'Compassionate Care',
    description: 'We treat every individual with dignity, respect, and care.',
  },
  {
    title: 'Family-Centered',
    description: 'We work with families toward progress that lasts.',
  },
  {
    title: 'Evidence-Based',
    description: 'Our methods are grounded in proven scientific research and data.',
  },
  {
    title: 'Individualized',
    description: 'Each treatment plan is written around one person\'s needs and goals.',
  },
];

export default function About() {
  return (
    <section id="about" className="container-custom pb-16 md:pb-24">
      <div className="grid gap-10 border-t border-line pt-14 md:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <h2>Helping Individuals with Autism Build Skills at Home</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:gap-4">
            <img
              src="/images/about-3.jpg"
              alt="Parent carrying one child on their shoulders and holding another"
              className="col-span-2 aspect-[3/2] w-full object-cover object-[50%_20%]"
              loading="lazy"
              width="600"
              height="500"
            />
            <img
              src="/images/about-1.jpg"
              alt="Child drawing and creating art"
              className="aspect-square w-full object-cover"
              loading="lazy"
              width="600"
              height="400"
            />
            <img
              src="/images/about-2.jpg"
              alt="Parent and child learning together"
              className="aspect-square w-full object-cover"
              loading="lazy"
              width="600"
              height="500"
            />
          </div>
        </div>

        <div>
          <div className="lead space-y-5">
            <p>
              Modern Steps ABA provides evidence-based Applied Behavior Analysis (ABA) therapy.
              Our experienced Board Certified Behavior Analysts (BCBAs) and Registered Behavior
              Technicians (RBTs) work together on a treatment plan for each individual&apos;s needs.
            </p>
            <p>
              We involve caregivers in every step of therapy so progress lasts. Working in the
              home, a client&apos;s natural environment, helps skills carry over to other settings.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10">
            <p className="sm:w-32">
              <span className="block font-heading text-6xl font-semibold leading-none text-primary">10+</span>
              <span className="mt-2 block text-base leading-snug text-muted">Years of Combined Experience</span>
            </p>
            {/* Founder story */}
            <div className="space-y-5 text-muted">
              <p>
                Jasmeet has spent over 12 years in ABA, starting as a behavior technician, then as a supervisor, and now as a Board Certified Behavior Analyst. In 2024, she turned that experience into Modern Steps ABA: the company she&apos;d always wanted to build, one that holds itself to ethical, high-quality ABA and takes real care of the people providing it.
              </p>
              <p>
                Mohmeet&apos;s background is in sports medicine, public health, and business, which showed him firsthand how the right care changes a family&apos;s daily life. Together, they started Modern Steps to bring in-home ABA therapy to families across Virginia.
              </p>
              <p>
                That&apos;s still what the company runs on: the daily impact on children&apos;s lives. Every plan, every session, every hire comes back to that.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title}>
                <h3>{value.title}</h3>
                <p className="mt-1 text-muted">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
