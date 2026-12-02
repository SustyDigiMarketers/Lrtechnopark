import React from 'react';

interface ContactSectionProps {
  onOpenEnquiry: (topic?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenEnquiry }) => {
  return (
    <section id="contact" className="lrtp-section lrtp-contact-bg text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="grid grid-cols-[1fr_0.8fr] max-[1000px]:grid-cols-1 gap-[22px] items-center">
          {/* Left Column */}
          <div>
            <div className="lrtp-head !mb-[26px]">
              <div className="lrtp-eyebrow">Contact</div>
              <h2>Let&apos;s discuss your project.</h2>
              <p>
                For CCTV, networking, IT infrastructure, automation, fire alarm, BMS or product requirements.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[12px]">
              <a
                href="https://wa.me/918489462856?text=Hello%20LR%20TechnoPark%2C%20I%20need%20a%20quotation."
                target="_blank"
                rel="noopener noreferrer"
                className="lrtp-btn"
              >
                Chat on WhatsApp →
              </a>

              <button
                type="button"
                onClick={() => onOpenEnquiry('General Project Consultation')}
                className="lrtp-btn-ghost"
              >
                Request Project Proposal
              </button>
            </div>
          </div>

          {/* Right Column: Contact Card */}
          <div className="p-[28px] border border-[var(--line)] rounded-[24px] bg-[var(--surface-contact)]">
            <div className="lrtp-eyebrow">Coimbatore • Kalapatti</div>

            <div className="text-[22px] font-black my-[10px] text-[var(--text)]">
              <a href="tel:+917339333683" className="hover:text-[var(--gold2)] transition-colors">
                +91 73393 33683
              </a>
            </div>

            <div className="text-[22px] font-black my-[10px] text-[var(--text)]">
              <a href="tel:+918489462856" className="hover:text-[var(--gold2)] transition-colors">
                +91 84894 62856
              </a>
            </div>

            <div className="mt-3 text-[14px]">
              <a
                href="mailto:sales@lrtechnopark.com"
                className="text-[var(--gold2)] hover:underline font-medium"
              >
                sales@lrtechnopark.com
              </a>
            </div>

            <p className="text-[var(--muted)] text-[14px] mt-3 mb-0">
              Kalapatti, Coimbatore, Tamil Nadu 641048 • Insight. Innovation. Impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
