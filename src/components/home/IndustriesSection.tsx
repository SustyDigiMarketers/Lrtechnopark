import React from 'react';

interface IndustriesSectionProps {
  onNavigate?: (view: string) => void;
}

export const IndustriesSection: React.FC<IndustriesSectionProps> = () => {
  const industries = [
    'Homes & Villas',
    'Offices',
    'Retail & Grocery',
    'Schools & Institutes',
    'Gyms & Fitness',
    'Hotels & Restaurants',
    'Warehouses & Logistics',
    'Commercial Buildings',
    'Events & Temporary Projects',
    'Healthcare & Life Sciences',
    'Banking & Financial (BFSI)',
    'Smart Manufacturing'
  ];

  return (
    <section id="industries" className="lrtp-section text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">Industries</div>
          <h2>Solutions for different working environments.</h2>
          <p>
            Tailored IT, networking, surveillance, and automated building infrastructure across industry sectors.
          </p>
        </div>

        <div className="flex flex-wrap gap-[10px]">
          {industries.map((name, index) => (
            <div
              key={index}
              className="px-[15px] py-[12px] border border-[var(--input-border)] rounded-full text-[var(--pill-text)] bg-[var(--pill-bg)] text-[14px] hover:border-[var(--gold)] hover:text-[var(--gold2)] transition-colors cursor-default"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
