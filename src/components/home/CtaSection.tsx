import React from 'react';
import { ArrowRight, Headphones, Package } from 'lucide-react';
import { AnimatedReveal } from '../motion/AnimatedReveal';

interface CtaSectionProps {
  onNavigate: (view: string) => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  onNavigate
}) => {
  return (
    <section className="py-20 sm:py-28 bg-[var(--bg)] relative overflow-hidden border-t border-[var(--line)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedReveal variant="scale">
          <div className="rounded-3xl bg-[var(--surface)] text-[var(--text)] p-8 sm:p-12 lg:p-16 border border-[var(--line)] shadow-2xl relative overflow-hidden">
            {/* Ambient Lighting */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[var(--gold)]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[var(--gold2)]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold)] text-xs font-mono font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />
                  <span>READY TO START?</span>
                </div>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-[1.1]">
                  Let's Build Your Infrastructure.
                </h2>

                <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl font-normal leading-relaxed">
                  Speak with our engineers, explore commercial hardware, or request custom technology quotations.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="w-full py-3.5 px-6 rounded-full bg-[var(--gold2)] hover:brightness-105 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[var(--gold)]/15 active:scale-98"
                >
                  <Headphones className="w-4 h-4 text-slate-950" />
                  <span>Talk to Us</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="w-full py-3.5 px-6 rounded-full bg-[var(--surface2)] hover:bg-[var(--line)] text-[var(--text)] font-semibold text-sm border border-[var(--line)] hover:border-[var(--gold)]/40 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-98"
                >
                  <Package className="w-4 h-4 text-[var(--gold)]" />
                  <span>Browse Products Catalog</span>
                </button>
              </div>
            </div>
          </div>
        </AnimatedReveal>
      </div>
    </section>
  );
};
