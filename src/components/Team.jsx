import { FaFacebookF, FaInstagram } from 'react-icons/fa';
import { FACEBOOK_URL, INSTAGRAM_URL } from '../config/site.js';

const teamMembers = [
  {
    name: 'Jasmeet Kooner MA, BCBA, LBA',
    title: 'Founder and Clinical Director',
    image: '/images/team-jasmeet.jpg',
    bio: 'Jasmeet has over a decade of experience in working with children to enhance their independence and skills in communication, adaptive, behavioral and social development. She has experience working with a diverse population including; Autism, ADHD, cerebral palsy, down syndrome, epilepsy, anxiety and depression. She obtained her graduate degree in Professional Behavior Analysis from Florida Institute of Technology.',
  },
  {
    name: 'Mohmeet Choudhary, MPH, MBA',
    title: 'Co-Founder and President',
    image: '/images/team-mohmeet.jpg',
    bio: 'Mohmeet currently serves as the president at Modern Steps ABA and oversees all administrative, HR and operations. He obtained his graduate degree of Public Health in 2021 and followed with a second graduate degree in Business Administration in 2024.',
    socials: {
      facebook: FACEBOOK_URL,
      instagram: INSTAGRAM_URL,
    },
  },
];

export default function Team() {
  return (
    <section id="team" className="section-padding bg-primary text-white">
      <div className="container-custom">
        <h2>Your Leadership Team</h2>
        <p className="mt-4 max-w-2xl text-xl">
          Our team has a wealth of knowledge in the ABA field to provide the
          highest quality of care for your family
        </p>

        <div className="mt-12 grid gap-14 md:grid-cols-2 md:gap-16">
          {teamMembers.map((member) => (
            <article key={member.name}>
              <img
                src={member.image}
                alt={member.name}
                className="aspect-square w-full max-w-80 object-cover"
                loading="lazy"
                width="400"
                height="400"
              />
              <h3 className="mt-6 text-3xl">{member.name}</h3>
              <p className="mt-1 text-xl text-secondary">{member.title}</p>
              <p className="mt-4">{member.bio}</p>
              {member.socials && (
                <div className="mt-3 -ml-3 flex">
                  <a
                    href={member.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} Facebook`}
                    className="flex size-12 items-center justify-center hover:text-secondary"
                  >
                    <FaFacebookF size={22} aria-hidden="true" />
                  </a>
                  <a
                    href={member.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} Instagram`}
                    className="flex size-12 items-center justify-center hover:text-secondary"
                  >
                    <FaInstagram size={24} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>

        <a href="#contact" className="btn-light mt-12">
          Contact Us
        </a>
      </div>
    </section>
  );
}
