import React from 'react';

export const ProjectShowcaseSection: React.FC = () => {
  const projects = [
    {
      id: 'proj-01',
      tag: '01 / CCTV',
      title: 'Camera Installation',
      image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
      description: 'High-definition 4K IP security cameras with night vision and remote NVR monitoring.'
    },
    {
      id: 'proj-02',
      tag: '02 / AUTOMATION',
      title: 'Automatic Door',
      image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
      description: 'Automated glass sliding doors with smart motion radar and biometric access control.'
    },
    {
      id: 'proj-03',
      tag: '03 / VIDEO DOOR',
      title: 'Smart Entry',
      image: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80',
      description: 'Touchscreen video door phone with two-way audio, mobile unlock, and visitor logging.'
    }
  ];

  return (
    <section id="projects" className="lrtp-section-dark text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="lrtp-head">
          <div className="lrtp-eyebrow">Project showcase</div>
          <h2>Real work. Real installations.</h2>
          <p>
            Verified on-site deployments across corporate, commercial, and residential environments.
          </p>
        </div>

        <div className="grid grid-cols-3 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-[16px]">
          {projects.map((item) => (
            <div
              key={item.id}
              className="border border-[var(--line)] rounded-[20px] overflow-hidden bg-[var(--surface)] group hover:border-[var(--card-hover-border)] transition-colors flex flex-col"
            >
              <div className="relative w-full h-[285px] overflow-hidden bg-[var(--surface2)]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="p-[15px] flex-1">
                <small className="text-[var(--gold2)] font-black text-[12px] tracking-wide block">
                  {item.tag}
                </small>
                <h3 className="text-[19px] font-bold text-[var(--text)] mt-1 mb-1.5 group-hover:text-[var(--gold2)] transition-colors">
                  {item.title}
                </h3>
                <p className="text-[13px] text-[var(--muted)] leading-relaxed m-0">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
