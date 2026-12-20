import { useState } from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';
import { FAQS } from '../data/faqs.js';

function FAQItem({ faq, isOpen, onClick, index }) {
  const panelId = `faq-panel-${index}`;
  return (
    <div className="border-t border-tan last:border-b">
      <h3>
        <button
          type="button"
          onClick={onClick}
          className="flex w-full items-center justify-between gap-6 py-5 text-left hover:text-primary"
          aria-expanded={isOpen}
          aria-controls={panelId}
        >
          <span>{faq.question}</span>
          <span className="shrink-0 text-primary" aria-hidden="true">
            {isOpen ? <FaMinus size={20} /> : <FaPlus size={20} />}
          </span>
        </button>
      </h3>
      <p id={panelId} hidden={!isOpen} className="pb-7 md:pr-12">
        {faq.answer}
      </p>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-custom grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2>Frequently Asked Questions</h2>
          <p className="mt-5 mb-8 text-xl">
            Have questions? We have answers. If you don&apos;t see your question
            here, feel free to reach out to us directly.
          </p>
          <a href="#contact" className="btn-primary">
            Ask a Question
          </a>
        </div>

        <div>
          {FAQS.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
