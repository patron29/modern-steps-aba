const values = [
  {
    title: 'Compassionate Care',
    description: 'Every individual is treated with dignity, respect, and genuine care.',
  },
  {
    title: 'Family-Centered',
    description: 'We partner with families to create meaningful, lasting progress.',
  },
  {
    title: 'Evidence-Based',
    description: 'Our methods are grounded in proven scientific research and data.',
  },
  {
    title: 'Individualized',
    description: 'Treatment plans tailored to each person\'s unique needs and goals.',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2>Empowering Individuals with Autism to Grow and Thrive</h2>
          <div className="space-y-5 text-xl">
            <p>
              At Modern Steps ABA, we are dedicated to providing high-quality, evidence-based
              Applied Behavior Analysis (ABA) therapy services. Our team of experienced
              Board Certified Behavior Analysts (BCBAs) and Registered Behavior Technicians (RBTs)
              work collaboratively to create personalized treatment plans that address the unique
              needs of each individual.
            </p>
            <p>
              We believe in a family-centered approach, involving caregivers in every step
              of the therapeutic process to ensure lasting progress. Our in-home services
              allow us to work with clients in their natural environment, promoting
              generalization of skills across settings.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-[5fr_4fr_4fr] md:gap-5">
          <img
            src="/images/about-3.jpg"
            alt="Parent holding two children outdoors"
            className="col-span-2 h-72 w-full object-cover md:col-span-1 md:h-96"
            loading="lazy"
            width="600"
            height="500"
          />
          <img
            src="/images/about-2.jpg"
            alt="Parent and child learning together"
            className="h-52 w-full object-cover md:h-96"
            loading="lazy"
            width="600"
            height="500"
          />
          <img
            src="/images/about-1.jpg"
            alt="Child drawing and creating art"
            className="h-52 w-full object-cover md:h-96"
            loading="lazy"
            width="600"
            height="400"
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_3fr] lg:gap-16">
          <p className="text-primary">
            <span className="block text-8xl font-extrabold leading-none">10+</span>
            <span className="text-xl font-bold">Years of Combined Experience</span>
          </p>
          <div className="grid gap-x-12 gap-y-7 sm:grid-cols-2">
            {values.map((value) => (
              <div key={value.title}>
                <h3 className="mb-1">{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
