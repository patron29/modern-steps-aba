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
      <PageHeader heading="Guide Not Found">
        <p>This guide does not exist or has been moved.</p>
        <Link to="/resources" className="btn-light">
          Browse Parent Resources
        </Link>
      </PageHeader>
    );
  }

  return (
    <>
      <PageHeader heading={guide.title}>
        <p>{guide.intro}</p>
      </PageHeader>
      <div className="container-custom py-6">
        {guide.sections.map((section) => (
          <section key={section.heading} className="row">
            <h2>{section.heading}</h2>
            <div className="space-y-4">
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
          <section className="gap-x-14 py-8 md:columns-2">
            {guide.terms.map((item) => (
              <div key={item.term} className="break-inside-avoid pb-8">
                <h3 className="mb-1">{item.term}</h3>
                <p>{item.definition}</p>
              </div>
            ))}
          </section>
        )}

        <section className="row">
          <h2>More parent resources</h2>
          <ul>
            {otherGuides.map((other) => (
              <li key={other.slug}>
                <Link to={`/resources/${other.slug}`} className="link inline-block py-2">
                  {other.title}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/resources" className="link inline-block py-2">
                Parent Resources
              </Link>
            </li>
          </ul>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
