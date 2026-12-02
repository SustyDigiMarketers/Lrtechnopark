import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Can I request a CCTV quotation through the website?',
      answer: 'Yes. Use the WhatsApp buttons or contact section and share the location, approximate camera count and requirement.'
    },
    {
      question: 'Can I rent computers or projectors?',
      answer: 'Yes. The Rental section is designed for desktop/computer, projector, printer, coffee machine, display and IT accessory rental enquiries.'
    },
    {
      question: 'Do you provide software solutions?',
      answer: 'Yes. The Software Solutions section covers endpoint security, billing/accounting, retail POS, business management, gym, school, hospitality and inventory solutions.'
    },
    {
      question: 'Can customers apply for technical jobs?',
      answer: 'Yes. Candidates can select a technical vacancy and submit their basic details through the Careers section via WhatsApp or the online form.'
    },
    {
      question: 'Are product prices fixed?',
      answer: 'Product prices shown as indicative should be confirmed before publishing. Brand, model, configuration, stock, GST and market pricing can change.'
    }
  ];

  return (
    <section id="faq" className="lrtp-section-dark text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">FAQ</div>
          <h2>Common questions.</h2>
        </div>

        <div className="grid gap-[10px] max-w-[900px]">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="border border-[var(--line)] rounded-[15px] bg-[var(--surface-card)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="w-full px-[18px] py-[16px] text-left flex items-center justify-between gap-4 cursor-pointer font-extrabold text-[15px] text-[var(--text)] hover:text-[var(--gold2)] transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[var(--gold2)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-[18px] pb-[16px] pt-[2px] text-[var(--muted)] text-[14px] leading-[1.55]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
