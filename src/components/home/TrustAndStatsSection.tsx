import React from 'react';

export const TrustAndStatsSection: React.FC = () => {
  const stats = [
    { value: '360°', label: 'Technology support approach' },
    { value: '6+', label: 'Core service categories' },
    { value: '24/7', label: 'Enquiry access via WhatsApp' },
    { value: '1 Team', label: 'Design • Supply • Install • Support' }
  ];

  const checkItems = [
    'Site survey & requirement analysis',
    'Product selection & quotation',
    'Installation & configuration',
    'Testing, handover & support',
    'Rental & software solution enquiries'
  ];

  return (
    <section className="lrtp-section text-[var(--text)]">
      <div className="lrtp-wrap">
        {/* Reference 4-Column Stat Bar with 1px Hairline Dividers */}
        <div className="grid grid-cols-4 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-[1px] bg-[var(--stat-divider)] border border-[var(--stat-divider)] rounded-[20px] overflow-hidden mt-[45px] max-[650px]:mt-0">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-[var(--surface-card)] p-[23px]">
              <b className="text-[28px] font-extrabold text-[var(--gold2)] block leading-tight">
                {stat.value}
              </b>
              <span className="text-[12px] text-[var(--muted)] block mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Two-Column Trust Boxes */}
        <div className="grid grid-cols-2 max-[1000px]:grid-cols-1 gap-[18px] mt-[28px]">
          {/* Left Box: Why LR TechnoPark */}
          <div className="p-[25px] border border-[var(--line)] rounded-[22px] bg-[var(--surface-card)]">
            <div className="lrtp-eyebrow">Why LR TechnoPark</div>
            <h2 className="text-[32px] leading-[1.1] font-extrabold text-[var(--text)] mt-[12px] mb-[14px]">
              One technical partner for your technology needs.
            </h2>
            <p className="text-[var(--muted)] text-[15px] leading-[1.55] m-0">
              From a single CCTV camera to a complete IT and networking infrastructure, LR TechnoPark serves as a single point of contact for technology projects, products, rental and software solutions.
            </p>
          </div>

          {/* Right Box: What we handle */}
          <div className="p-[25px] border border-[var(--line)] rounded-[22px] bg-[var(--surface-card)]">
            <div className="lrtp-eyebrow">What we handle</div>
            <div className="mt-[14px]">
              {checkItems.map((item, index) => (
                <div key={index} className="my-[10px] text-[var(--text-soft)] text-[15px] flex items-start">
                  <b className="text-[var(--gold2)] mr-[8px] font-black">✓</b>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
