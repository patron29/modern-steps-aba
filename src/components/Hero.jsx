const facts = [
  'Board Certified Behavior Analysts',
  'Insurance Accepted',
  'In-Home Services',
  'Primarily Ages 2-16',
  'No Waitlist',
];

export default function Hero() {
  return (
    <section id="home" className="bg-cream pt-18 lg:pt-20">
      <div className="container-custom grid items-center gap-10 py-8 md:py-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1>
            In-Home ABA Therapy in Virginia
            <span className="mt-4 block text-[1.375rem] leading-snug tracking-normal md:text-[1.75rem]">
              Taking Modern Steps Toward Progress
            </span>
          </h1>
          <p className="lead mt-5 max-w-xl text-muted">
            Modern Steps ABA provides in-home ABA therapy for individuals with autism.
            Our team brings compassionate, evidence-based care to your home. Now
            enrolling with no waitlist.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Get a Free Consultation
            </a>
            <a href="#services" className="btn-outline text-primary">
              Learn More
            </a>
          </div>
        </div>
        <div className="step-photo">
          <img
            src="/images/hero-train-1180.webp"
            srcSet="/images/hero-train-640.webp 640w, /images/hero-train-1180.webp 1180w"
            sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, calc(100vw - 2.5rem)"
            alt="An adult and a young girl playing with a wooden toy train on the floor"
            fetchPriority="high"
            width="1180"
            height="1080"
            className="aspect-[5/4] w-full object-cover lg:aspect-[59/54]"
          />
        </div>
      </div>
      <div className="bg-primary text-white">
        <div className="container-custom py-5 lg:flex lg:items-baseline lg:justify-between lg:gap-8">
          <p className="font-semibold">Virginia&apos;s Trusted ABA Therapy Provider</p>
          <ul className="mt-1 flex flex-wrap gap-x-6 gap-y-1 text-base lg:mt-0">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
