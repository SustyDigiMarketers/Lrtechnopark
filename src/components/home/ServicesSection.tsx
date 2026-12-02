import React from 'react';

interface ServicesSectionProps {
  onOpenEnquiry: (serviceName: string) => void;
  onNavigate?: (view: string, param?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenEnquiry
}) => {
  const services = [
    {
      id: 'cctv',
      symbol: '◉',
      title: 'CCTV & Surveillance',
      desc: 'IP/HD cameras, NVR/DVR, remote viewing, recording and installation.'
    },
    {
      id: 'networking',
      symbol: '⌁',
      title: 'Networking Infrastructure',
      desc: 'LAN, Wi-Fi, switches, routers, racks, fibre and structured cabling.'
    },
    {
      id: 'it-infra',
      symbol: '▣',
      title: 'IT Infrastructure',
      desc: 'Desktop, laptop, server, storage, peripherals and business IT support.'
    },
    {
      id: 'automation',
      symbol: '↻',
      title: 'Automation & Automatic Door',
      desc: 'Automatic doors, smart controls and connected building solutions.'
    },
    {
      id: 'fire-alarm',
      symbol: '△',
      title: 'Fire Alarm System',
      desc: 'Detection, alarm, installation, commissioning and maintenance.'
    },
    {
      id: 'bms',
      symbol: '⌗',
      title: 'Building Management',
      desc: 'Monitoring and control of integrated building systems.'
    }
  ];

  return (
    <section id="services" className="lrtp-section text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">Services</div>
          <h2>Complete technology solutions.</h2>
          <p>
            Design, supply, installation, configuration and support from one technical team.
          </p>
        </div>

        <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-[17px]">
          {services.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenEnquiry(item.title)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenEnquiry(item.title);
                }
              }}
              className="lrtp-card cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="lrtp-ico">{item.symbol}</div>
                <h3 className="text-[19px] font-bold text-[var(--text)] group-hover:text-[var(--gold2)] transition-colors mt-[15px] mb-[7px]">
                  {item.title}
                </h3>
                <p className="text-[var(--muted)] text-[15px] leading-[1.55] m-0">
                  {item.desc}
                </p>
              </div>

              <div className="mt-[16px] pt-[12px] border-t border-[var(--line)] flex items-center justify-between text-[12px] font-bold text-[var(--gold2)]">
                <span>Request Solution</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
