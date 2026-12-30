import BookLink from './BookLink';

// The selling points themselves are listed once, in TrustBar.
export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-primary py-14 text-white md:py-20">
      <div className="container-custom grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
        <div>
          <h2>The Modern Steps Difference</h2>
          <p className="lead mt-4 max-w-2xl">
            A BCBA-owned provider of ABA therapy at home, with caregivers involved and progress tracked with data.
          </p>
        </div>
        <div>
          <p className="mb-4 font-semibold">Ready to take the first step toward progress?</p>
          <BookLink className="btn-light" />
        </div>
      </div>
    </section>
  );
}
