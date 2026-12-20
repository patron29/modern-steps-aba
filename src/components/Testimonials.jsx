import { FaStar } from 'react-icons/fa';

const testimonials = [
  {
    id: 1,
    name: 'Samantha Lee',
    role: 'Google Review',
    content:
      'Heather and charlie have been amazing to work with, we love the organic approach and the fact they also include his trauma into treatment plan.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Jaspreet',
    role: 'Google Review',
    content:
      'I can confidently say that their expertise and professionalism were exceptional. From the very beginning, they demonstrated an in-depth understanding of behavioral principles and tailored interventions to suit individual needs.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Blair Engleman',
    role: 'Google Review',
    content:
      'They\'ve been amazing. I appreciate all their help!!!',
    rating: 5,
  },
  {
    id: 4,
    name: 'Muzhda Sharifi',
    role: 'Google Review',
    content:
      'Modern Steps ABA has been wonderful to work with. Their team is professional, caring, and truly dedicated to making a difference. Highly recommend!',
    rating: 5,
  },
];

function Stars({ count, label }) {
  return (
    <span className="flex gap-1 text-star" role="img" aria-label={label}>
      {[...Array(count)].map((_, i) => (
        <FaStar key={i} aria-hidden="true" />
      ))}
    </span>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2>What Families Say</h2>
            <p className="mt-4 text-xl">
              Don&apos;t just take our word for it. Hear from the families
              we&apos;ve had the privilege to serve.
            </p>
          </div>
          <div className="text-xl lg:justify-self-end">
            <Stars count={5} label="Rated 5 out of 5 stars on Google" />
            <p className="mt-2 font-bold">Rated 5.0 on Google</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Modern+Steps+ABA+Woodbridge+VA"
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-block py-2"
            >
              Read our reviews on Google
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
          {testimonials.map((review) => (
            <figure key={review.id}>
              <Stars count={review.rating} label={`${review.rating} out of 5 stars`} />
              <blockquote className="mt-3 text-2xl leading-snug">
                &ldquo;{review.content}&rdquo;
              </blockquote>
              <figcaption className="mt-4">
                <span className="block font-bold">{review.name}</span>
                <span>{review.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-14 max-w-2xl text-base">
          Reviews are voluntary and do not affect services in any way. The names shown are as they appear on our public Google page.
        </p>
      </div>
    </section>
  );
}
