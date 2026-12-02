import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainerVariants, staggerItemVariants } from '../../animations';

interface HeroSectionProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenTracker: () => void;
  onOpenCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = () => {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-[130px] pb-[70px] overflow-hidden lrtp-hero-bg text-[var(--text)] flex items-center"
    >
      {/* Subtle Grid Overlay with Bottom Fade Mask */}
      <div className="lrtp-hero-grid" />

      <div className="lrtp-wrap relative z-10">
        <motion.div
          variants={staggerContainerVariants(0.08, 0.03)}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 max-[1000px]:grid-cols-1 gap-[45px] items-center"
        >
          {/* Left Column: Eyebrow, Dominant Headline, Lead, Actions */}
          <div className="text-left">
            <motion.div variants={staggerItemVariants} className="lrtp-eyebrow">
              Security • Networking • IT Infrastructure
            </motion.div>

            <motion.h1
              variants={staggerItemVariants}
              className="text-[clamp(45px,6vw,78px)] max-[650px]:text-[45px] font-extrabold leading-none tracking-[-0.05em] mt-[14px] mb-[22px] text-[var(--text)]"
            >
              Smart systems.
              <br />
              <span className="text-[var(--gold2)]">Strong infrastructure.</span>
            </motion.h1>

            <motion.p
              variants={staggerItemVariants}
              className="text-[18px] text-[var(--muted)] max-w-[680px] leading-[1.55] m-0"
            >
              LR TechnoPark provides CCTV, networking, IT infrastructure, automation, fire alarm, BMS and technology products for homes, offices and commercial environments.
            </motion.p>

            <motion.div
              variants={staggerItemVariants}
              className="flex gap-[12px] flex-wrap mt-[28px]"
            >
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('products');
                }}
                className="lrtp-btn"
              >
                Explore Products
              </a>

              <a
                href="#careers"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('careers');
                }}
                className="lrtp-btn-ghost"
              >
                View Careers
              </a>
            </motion.div>
          </div>

          {/* Right Column: Large Rounded Project Media Card */}
          <motion.div variants={staggerItemVariants}>
            <div className="border border-[var(--line)] rounded-[26px] overflow-hidden bg-[var(--surface)] shadow-[0_30px_90px_rgba(0,0,0,0.55)] group">
              <div className="relative w-full h-[450px] max-[1000px]:h-[380px] max-[650px]:h-[280px] overflow-hidden bg-[var(--surface2)]">
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80"
                  alt="Live CCTV & IT Infrastructure Installation"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)]/60 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="px-[17px] py-[14px] flex items-center justify-between text-[var(--muted)] text-[13px] border-t border-[var(--line)]">
                <span className="flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[var(--gold2)]" />
                  <span>LIVE PROJECT SHOWCASE</span>
                </span>
                <span>CCTV Installation</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
