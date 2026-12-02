import React from 'react';

export const HowWeWorkSection: React.FC = () => {
  const steps = [
    {
      num: '01 / DISCOVER',
      title: 'Understand',
      description: 'Requirement, site, users, coverage and budget are discussed.'
    },
    {
      num: '02 / DESIGN',
      title: 'Plan',
      description: 'System architecture, products, quantities and scope are proposed.'
    },
    {
      num: '03 / DEPLOY',
      title: 'Install',
      description: 'Supply, installation, configuration, testing and commissioning.'
    },
    {
      num: '04 / SUPPORT',
      title: 'Maintain',
      description: 'Service, upgrades, rental support and future technology requirements.'
    }
  ];

  return (
    <section className="lrtp-section-dark text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">How We Work</div>
          <h2>From requirement to working system.</h2>
          <p>
            A simple process customers can understand before they contact the team.
          </p>
        </div>

        <div className="grid grid-cols-4 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-[14px]">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="p-[22px] border border-[var(--line)] rounded-[18px] bg-[var(--surface-card)] hover:border-[var(--card-hover-border)] transition-colors"
            >
              <div className="font-black text-[var(--gold2)] text-[12px] tracking-[0.15em]">
                {step.num}
              </div>
              <h3 className="text-[19px] font-bold text-[var(--text)] my-[9px]">
                {step.title}
              </h3>
              <p className="text-[var(--muted)] text-[14px] leading-[1.55] m-0">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
