import React from 'react';

interface SoftwareSectionProps {
  onOpenEnquiry: (topic: string) => void;
}

export const SoftwareSection: React.FC<SoftwareSectionProps> = ({ onOpenEnquiry }) => {
  const softwareSolutions = [
    {
      id: 'endpoint-sec',
      name: 'Endpoint Security',
      emoji: '🛡️',
      description: 'Endpoint protection, antivirus, device security, policy management and security monitoring solutions.'
    },
    {
      id: 'billing-acc',
      name: 'Billing & Accounting',
      emoji: '🧾',
      description: 'Accounting, invoicing, GST billing, inventory and business finance software solutions such as Tally-type accounting platforms.'
    },
    {
      id: 'retail-pos',
      name: 'Retail / Grocery Software',
      emoji: '🛒',
      description: 'POS billing, inventory, barcode, purchase, sales and customer management solutions for retail and grocery businesses.'
    },
    {
      id: 'business-erp',
      name: 'Business Management',
      emoji: '🏢',
      description: 'ERP, CRM, HR, payroll, attendance and workflow solutions for growing businesses.'
    },
    {
      id: 'gym-software',
      name: 'Gym / Fitness Software',
      emoji: '🏋️',
      description: 'Membership, billing, attendance, renewals, trainer and customer management for gyms and fitness centres.'
    },
    {
      id: 'school-software',
      name: 'School / Institute Software',
      emoji: '🏫',
      description: 'Student management, fees, attendance, communication and administration solutions for institutions.'
    },
    {
      id: 'hotel-software',
      name: 'Hotel / Restaurant Software',
      emoji: '🏨',
      description: 'POS, billing, table/order management, inventory and operational software for hospitality businesses.'
    },
    {
      id: 'inventory-software',
      name: 'Inventory & Warehouse',
      emoji: '📦',
      description: 'Stock control, purchase, sales, barcode and warehouse workflow solutions.'
    },
    {
      id: 'office-software',
      name: 'Office Productivity',
      emoji: '💼',
      description: 'Business productivity, collaboration, backup, email and document-management software solutions.'
    }
  ];

  return (
    <section id="software" className="lrtp-section-dark text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">Software Solutions</div>
          <h2>Business software. Security. Operations.</h2>
          <p>
            We can help select, supply, deploy, configure and support software solutions according to business requirements and licensing terms.
          </p>
        </div>

        <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-[17px]">
          {softwareSolutions.map((item) => (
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
                  Get Solution
                </button>
                <a
                  href={`https://wa.me/918489462856?text=${encodeURIComponent(`Hello LR TechnoPark, I need a software solution for: ${item.name}`)}`}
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
