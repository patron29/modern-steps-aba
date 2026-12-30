import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Natural Environment Teaching (NET)',
    image: '/images/service-1.jpg',
    link: '/services/natural-environment-teaching',
    description: [
      'Natural Environment Teaching (NET) is a practical approach used in special education and applied behavior analysis (ABA) to teach children with developmental delays or disabilities essential skills within their natural environment.',
      'This training method focuses on creating a supportive and meaningful learning environment that closely resembles the child\'s everyday surroundings, such as home, school, or community.',
      'The aim is for children to learn functional skills and use them in different situations.',
    ],
  },
  {
    title: 'Functional Behavior Assessment (FBA)',
    image: '/images/service-2.jpg',
    link: '/services/functional-behavior-assessment',
    description: [
      'Functional Behavior Assessment (FBA) is a process to understand why a child engages in challenging behaviors. It involves gathering information to identify the underlying function or purpose of the behavior.',
      'By conducting an FBA, parents can gain insights into what triggers the behavior and how it serves a specific purpose for their child.',
      'This assessment helps parents and professionals develop effective strategies to support and address the child\'s needs, promoting positive behavior and reducing challenging ones.',
    ],
  },
  {
    title: 'Caregiver Support',
    image: '/images/service-3.jpg',
    link: '/services/caregiver-training',
    description: [
      'The structure of parent training should aim to balance the caregiver\'s concerns with the child\'s ability to perform. Modern Steps staff strive to understand, reflect and empathize with the individual needs of caregivers. A core component of the parent training program also adheres to the Behavioral Skills Training Model (BST) developed by Miltenberger (2003).',
      'Parent training sessions will be conducted in all of the following categories:',
    ],
    features: [
      'Indirect/ Direct Instruction',
      'Informative Discussion',
      'Powerpoint on Focused Skills',
      'Hands on coaching/modeling',
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-mint">
      <div className="container-custom">
        <h2>Our Services - Right at Home</h2>
        <p className="lead mt-4">Personalized ABA therapy, delivered in your home.</p>

        <div className="mt-12 space-y-14 md:space-y-20">
          {services.map((service) => (
            <article key={service.title} className="grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-14">
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[4/3] w-full object-cover object-[50%_30%] md:aspect-[5/6] md:max-h-120"
                loading="lazy"
                width="600"
                height="700"
              />
              <div className="max-w-2xl space-y-4 self-center">
                <h3 className="text-[1.75rem] leading-tight md:text-4xl">{service.title}</h3>
                {service.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {service.features && (
                  <ol className="list-decimal space-y-1 pl-6">
                    {service.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ol>
                )}
                <Link
                  to={service.link}
                  className="link inline-block py-2.5"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 sm:flex-row">
          <Link to="/services/in-home-aba-therapy" className="btn-outline text-primary">
            In-Home ABA Therapy
          </Link>
          <Link to="/services/early-intervention-aba" className="btn-outline text-primary">
            Early Intervention ABA
          </Link>
        </div>
      </div>
    </section>
  );
}
