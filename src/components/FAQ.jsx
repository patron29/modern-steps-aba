// The questions are adapted from Hairline UI's FAQ accordion.
// MIT License, Copyright (c) 2026 Hairline UI, https://hairlineui.com/license#components
import { useState } from 'react';
import { FAQS } from '../data/faqs.js';

function PlusMinus() {
  return (
    <span aria-hidden="true" className="relative flex size-5 shrink-0 items-center justify-center text-primary">
      <span className="absolute h-0.5 w-4 rounded-full bg-current" />
      <span className="absolute h-4 w-0.5 rounded-full bg-current transition-transform duration-300 ease-settle group-aria-expanded:scale-y-0" />
    </span>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section-padding">
      <div className="container-custom grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
        <div className="self-start lg:sticky lg:top-28">
          <h2>Frequently Asked Questions</h2>
          <p className="lead mt-4 mb-8 text-muted">
            If you don&apos;t see your question here, reach out to us directly.
          </p>
          <a href="#contact" className="btn-primary">
            Ask a Question
          </a>
        </div>

        <div className="border-b border-line">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="border-t border-line">
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${index}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left hover:text-primary"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                  >
                    {faq.question}
                    <PlusMinus />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className="answer"
                  data-open={isOpen}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="pr-10 pb-6 text-muted">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
