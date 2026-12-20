import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import CtaBand from '../components/CtaBand';
import PageHeader from '../components/PageHeader';
import { usePageHead } from '../utils/usePageHead.js';
import { GUIDES } from '../data/guides.js';

export default function ResourcesHub() {
  usePageHead('/resources');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <PageHeader heading="Parent Resources">
        <p>
          Guides written for parents, in plain language: how ABA starts, what the terms
          mean, and how to choose the right setting for your child.
        </p>
      </PageHeader>
      <div className="container-custom py-6">
        {GUIDES.map((guide) => (
          <article key={guide.slug} className="row">
            <h2>{guide.title}</h2>
            <div>
              <p>{guide.metaDescription}</p>
              <Link
                to={`/resources/${guide.slug}`}
                className="link mt-2 inline-block py-2"
                aria-label={`Read the guide: ${guide.title}`}
              >
                Read the guide
              </Link>
            </div>
          </article>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
