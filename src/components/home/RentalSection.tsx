import React from 'react';

interface RentalSectionProps {
  onOpenEnquiry: (topic: string) => void;
}

export const RentalSection: React.FC<RentalSectionProps> = ({ onOpenEnquiry }) => {
  const rentalItems = [
    {
      id: 'desktop-rental',
      name: 'Desktop / Computer Rental',
      emoji: '🖥️',
      description: 'Desktop systems and complete computer setups for offices, training programs, temporary projects and events.'
    },
    {
      id: 'projector-rental',
      name: 'Projector Rental',
      emoji: '📽️',
      description: 'Projectors, presentation setups and supporting accessories for meetings, classrooms, conferences and events.'
    },
    {
      id: 'printer-rental',
      name: 'Printer Rental',
      emoji: '🖨️',
      description: 'Laser and multifunction printer options for temporary offices, events, projects and business requirements.'
    },
    {
      id: 'coffee-rental',
      name: 'Coffee Machine Rental',
      emoji: '☕',
      description: 'Coffee machine rental for offices, meetings, events and commercial requirements.'
    },
    {
      id: 'display-rental',
      name: 'Display / TV Rental',
      emoji: '📺',
      description: 'Professional displays and presentation screens for events, conferences and temporary installations.'
    },
    {
      id: 'accessories-rental',
      name: 'IT Accessories Rental',
      emoji: '⌨️',
      description: 'Temporary keyboards, mice, webcams and other supporting equipment based on project requirements.'
    }
  ];

  return (
    <section id="rental" className="lrtp-section text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">Technology Rental</div>
          <h2>Rent the technology you need. Use it when you need it.</h2>
          <p>
            Short-term and project-based rental options for meetings, events, offices, training, presentations and temporary IT requirements. Availability and final rental pricing are confirmed based on duration and configuration.
          </p>
        </div>

        <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-[17px]">
          {rentalItems.map((item) => (
            <div key={item.id} className="lrtp-card flex flex-col justify-between group">
              <div>
                <div className="lrtp-ico">
                  <span role="img" aria-label={item.name}>{item.emoji}</span>
                </div>
                <h3 className="text-[19px] font-bold text-[var(--text)] group-hover:text-[var(--gold2)] transition-colors mt-[15px] mb-[7px]">
                  {item.name}
                </h3>
                <p className="text-[var(--muted)] text-[15px] leading-[1.55] m-0">
                  {item.description}
                </p>
              </div>

              <div className="mt-[16px]">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry(item.name)}
                  className="lrtp-btn w-full"
                >
                  Request Rental Quote
                </button>
                <a
                  href={`https://wa.me/918489462856?text=${encodeURIComponent(`Hello LR TechnoPark, I need a rental quotation for: ${item.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center text-[12px] font-medium text-[var(--muted)] hover:text-[var(--gold2)] transition-colors mt-2.5"
                >
                  Or enquire via WhatsApp →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
