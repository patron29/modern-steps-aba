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
    <section id="team" className="section-padding">
      <div className="container-custom">
        <h2>Your Leadership Team</h2>
        <p className="lead mt-4 max-w-2xl text-muted">
          Our team has a wealth of knowledge in the ABA field to provide the
          highest quality of care for your family
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {teamMembers.map((member) => (
            <article key={member.name} className="grid gap-6 sm:grid-cols-[13rem_minmax(0,1fr)] sm:gap-8">
              <img
                src={member.image}
                alt={member.name}
                className="aspect-square w-full max-w-60 object-cover"
                loading="lazy"
                width="400"
                height="400"
              />
              <div>
                <h3 className="text-2xl leading-tight">{member.name}</h3>
                <p className="mt-1 font-semibold text-primary">{member.title}</p>
                <p className="mt-4">{member.bio}</p>
                {member.socials && (
                  <div className="mt-4 -ml-3 flex">
                    <a
                      href={member.socials.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} Facebook`}
                      className="flex size-11 items-center justify-center rounded-full text-primary hover:bg-mint"
                    >
                      <FaFacebookF size={18} aria-hidden="true" />
                    </a>
                    <a
                      href={member.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} Instagram`}
                      className="flex size-11 items-center justify-center rounded-full text-primary hover:bg-mint"
                    >
                      <FaInstagram size={20} aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>

        <a href="#contact" className="btn-outline mt-12 text-primary">
          Contact Us
        </a>
      </div>
    </section>
  );
}
