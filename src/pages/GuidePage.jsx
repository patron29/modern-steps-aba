import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import { usePageHead } from '../utils/usePageHead.js';
import { GUIDES } from '../data/guides.js';

export default function GuidePage({ slug }) {
  const guide = GUIDES.find((item) => item.slug === slug);
  const otherGuides = GUIDES.filter((item) => item.slug !== slug);

  usePageHead(`/resources/${slug}`);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!guide) {
    return (
      <div className="container-custom pt-32 pb-20 md:pt-40 md:pb-28">
        <h1>Guide Not Found</h1>
        <p className="lead mt-5 mb-8 text-muted">This guide does not exist or has been moved.</p>
        <Link to="/resources" className="btn-primary">
          Browse Parent Resources
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-18 lg:pt-20">
      <PageHeader heading={guide.title}>
        <p>{guide.intro}</p>
      </PageHeader>

      <div className="container-custom py-6">
        {guide.sections.map((section) => (
          <section key={section.heading} className="row">
            <h2>{section.heading}</h2>
            <div className="space-y-5">
              {(section.paragraphs || []).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets && (
                <ul className="bullets">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}

        {guide.terms && (
          <section className="grid gap-x-16 gap-y-8 py-10 md:grid-cols-2 md:py-12">
            {guide.terms.map((item) => (
              <div key={item.term}>
                <h3>{item.term}</h3>
                <p className="mt-1">{item.definition}</p>
              </div>
            ))}
          </section>
        )}

        <section className="row">
          <h2>More parent resources</h2>
          <ul>
            {otherGuides.map((other) => (
              <li key={other.slug}>
                <Link to={`/resources/${other.slug}`} className="link inline-block py-2.5">
                  {other.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/resources" className="link inline-block py-2.5">
                Parent Resources
              </Link>
            </li>
          </ul>
        </section>
      </div>
      <CtaBand />
    </div>
  );
}
