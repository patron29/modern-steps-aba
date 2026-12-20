const facts = [
  'Board Certified Behavior Analysts',
  'Insurance Accepted',
  'In-Home Services',
  'Primarily Ages 2-16',
  'No Waitlist',
];

export default function Hero() {
  return (
    <section id="home" className="bg-primary text-white lg:grid lg:grid-cols-2">
      <div className="px-5 py-12 md:px-10 md:py-20 lg:ml-auto lg:flex lg:min-h-[38rem] lg:max-w-160 lg:flex-col lg:justify-center lg:pr-14">
        <h1 className="text-[clamp(2.875rem,6.4vw,5.25rem)]">
          Taking Modern Steps <span className="text-secondary">Toward Progress</span>
        </h1>
        <p className="mt-6 text-xl">
          Modern Steps ABA offers in-home ABA therapy, empowering individuals
          with autism to grow and thrive. Our expert team provides compassionate,
          evidence-based care in the comfort of your home. Now enrolling with no waitlist.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#contact" className="btn-light">
            Get a Free Consultation
          </a>
          <a href="#services" className="btn-outline">
            Learn More
          </a>
        </div>
        <p className="mt-8 text-base font-bold">Virginia&apos;s Trusted ABA Therapy Provider</p>
        <ul className="mt-1 flex flex-wrap gap-x-5 text-base">
          {facts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
      <img
        src="/images/hero-home.jpg"
        alt="A child and an adult building with wooden blocks on a living room rug"
        fetchPriority="high"
        width="1180"
        height="1120"
        className="aspect-[5/4] w-full object-cover lg:aspect-auto lg:h-full"
      />
    </section>
  );
}
