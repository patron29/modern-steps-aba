import { useEffect } from 'react';
import { usePageHead } from '../utils/usePageHead.js';
import CtaBand from './CtaBand';
import PageHeader from './PageHeader';
import { TextSections, CommonQuestions } from './TextSections';

export default function ServiceLayout({ path, heading, photo, intro = [], sections = [], faqs }) {
  usePageHead(path);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <div className="pt-18 lg:pt-20">
      <PageHeader heading={heading} photo={photo}>
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </PageHeader>
      <div className="container-custom py-6">
        <TextSections sections={sections} />
        {faqs && <CommonQuestions faqs={faqs} />}
      </div>
      <CtaBand />
    </div>
  );
}
