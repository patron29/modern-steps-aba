import { useEffect } from 'react';
import { usePageHead } from '../utils/usePageHead.js';
import CtaBand from './CtaBand';
import PageHeader from './PageHeader';
import { TextSections, CommonQuestions } from './TextSections';

export default function ServiceLayout({ path, heading, intro = [], sections = [], faqs }) {
  usePageHead(path);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [path]);

  return (
    <>
      <PageHeader heading={heading}>
        {intro.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </PageHeader>
      <div className="container-custom py-6">
        <TextSections sections={sections} />
        {faqs && <CommonQuestions faqs={faqs} />}
      </div>
      <CtaBand />
    </>
  );
}
