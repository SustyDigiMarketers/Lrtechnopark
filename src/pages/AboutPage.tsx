import React from 'react';
import { leadershipTeam, companyCertifications } from '../data/companyData';
import { ArrowRight, Cpu, Network, Shield, Wifi } from 'lucide-react';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeader } from '../components/ui/SectionHeader';

export const AboutPage: React.FC<{ onNavigate: (view: string) => void }> = ({ onNavigate }) => {
  return (
    <PageTransition className="pt-32 pb-24 bg-[var(--bg)] min-h-screen text-[var(--text)]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <SectionHeader
          indexTag="[ COMPANY // 2026 ]"
          badge="ABOUT LR TECHNO PARK"
          title="Enterprise IT Infrastructure."
          highlightText=""
          description="We provide commercial computer hardware, structured network cabling, next-gen firewalls, and enterprise CCTV systems for modern organizations."
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Who We Are & What We Do */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Who We Are (5 cols) */}
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] text-xs font-mono font-medium">
              <span>WHO WE ARE</span>
            </div>
            <h2 className="text-2xl font-bold text-[var(--text)] leading-snug">
              Reliable Technology Partner for Growing Businesses
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed font-normal">
              LR Techno Park is an enterprise IT infrastructure provider. We specialize in physical hardware procurement, structured network deployments, managed perimeter security, and 24/7 technical maintenance to keep organizations running without interruption.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="lrtp-btn !px-6 !py-3 !text-xs"
              >
                <span>Talk to Our Team</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* What We Do (7 cols) - 4 Clear Categories */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface2)] border border-[var(--line)] text-[var(--text-soft)] text-xs font-mono">
                <span>WHAT WE DO</span>
              </div>
              <span className="text-xs text-[var(--muted)] font-mono">4 Core Domains</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-2 hover:border-[var(--gold)]/50 transition-colors">
                <div className="w-10 h-10 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] flex items-center justify-center">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[var(--text)]">Computer Hardware</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  Commercial desktop PCs, CAD engineering workstations, server towers, and enterprise laptops.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-2 hover:border-[var(--gold)]/50 transition-colors">
                <div className="w-10 h-10 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] flex items-center justify-center">
                  <Network className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[var(--text)]">Networking</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  Structured Cat6/fiber cabling, server rack dress-up, managed L2/L3 switches, and routers.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-2 hover:border-[var(--gold)]/50 transition-colors">
                <div className="w-10 h-10 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] flex items-center justify-center">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[var(--text)]">CCTV Cameras</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  4K AI surveillance cameras, NVR storage matrix, night-vision perimeter security, and remote view.
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-2 hover:border-[var(--gold)]/50 transition-colors">
                <div className="w-10 h-10 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] flex items-center justify-center">
                  <Wifi className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[var(--text)]">WiFi &amp; Firewalls</h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">
                  High-density enterprise Wi-Fi 6/7 coverage, Next-Gen Firewall UTM policies, and VPN gateways.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why LR Techno Park - 4 Strong Points */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] text-xs font-mono font-medium">
              <span>WHY LR TECHNO PARK</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text)]">
              Engineered for Real-World Reliability
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] space-y-2.5 hover:border-[var(--gold)]/50 transition-colors">
              <div className="text-lg font-bold font-mono text-[var(--gold2)]">01</div>
              <h3 className="text-base font-bold text-[var(--text)]">Reliable Infrastructure</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Commercial-grade components and certified structured cabling tested with Fluke calibration instruments.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] space-y-2.5 hover:border-[var(--gold)]/50 transition-colors">
              <div className="text-lg font-bold font-mono text-[var(--gold2)]">02</div>
              <h3 className="text-base font-bold text-[var(--text)]">Practical Solutions</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Right-sized hardware and network architectures tailored to your facility without bloated costs.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] space-y-2.5 hover:border-[var(--gold)]/50 transition-colors">
              <div className="text-lg font-bold font-mono text-[var(--gold2)]">03</div>
              <h3 className="text-base font-bold text-[var(--text)]">Fast Support</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Guaranteed rapid response SLAs with on-site technician dispatch and direct spare parts replacement.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] space-y-2.5 hover:border-[var(--gold)]/50 transition-colors">
              <div className="text-lg font-bold font-mono text-[var(--gold2)]">04</div>
              <h3 className="text-base font-bold text-[var(--text)]">Scalable Technology</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">
                Modular server racks and multi-gigabit backbones that expand seamlessly as your headcount grows.
              </p>
            </div>
          </div>
        </div>

        {/* Leadership & Team */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-[var(--text)]">Leadership Team</h2>
              <p className="text-xs text-[var(--muted)]">Industry engineers with decades of hands-on deployment experience.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {leadershipTeam.map((leader, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl flex flex-col justify-between space-y-3 hover:border-[var(--gold)]/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] text-[var(--gold2)] flex items-center justify-center font-bold text-sm font-mono">
                    {leader.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[var(--text)]">{leader.name}</h4>
                    <div className="text-xs font-semibold text-[var(--gold2)]">{leader.role}</div>
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed pt-1">{leader.bio}</p>
                </div>
                <div className="text-[11px] text-[var(--muted)] font-mono pt-2 border-t border-[var(--line)]">
                  {leader.expertise}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications and Compliance */}
        <div className="p-8 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl">
          <div className="text-center max-w-xl mx-auto mb-6 space-y-1">
            <h3 className="text-base font-bold text-[var(--text)]">
              Certifications &amp; Standards Compliance
            </h3>
            <p className="text-xs text-[var(--muted)]">
              Enterprise standards governing our hardware supply chain and network installations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            {companyCertifications.map((cert, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] space-y-1"
              >
                <div className="font-bold text-xs text-[var(--text)]">{cert.name}</div>
                <div className="text-[10px] text-[var(--muted)] font-mono">{cert.issuer} &bull; {cert.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
