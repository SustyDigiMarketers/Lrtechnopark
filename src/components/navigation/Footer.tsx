import React from 'react';
import { Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenTracker: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenTracker
}) => {
  return (
    <footer className="bg-[#050607] border-t border-[#222a31] text-[#9ca5ae] text-sm">
      {/* Main Footer Grid */}
      <div className="lrtp-wrap py-14 sm:py-16 max-[650px]:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Col 1: Brand & Statement (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div
              onClick={() => {
                onNavigate('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-full bg-[var(--surface)] border border-[var(--gold)]/40 flex items-center justify-center text-white shadow-md group-hover:border-[var(--gold)] transition-colors overflow-hidden">
                <img src="/logo.png" alt="LR TechnoPark" className="w-full h-full object-contain rounded-full p-0.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-[0.06em] text-[#f5f6f7] leading-none">
                  LR TECHNOPARK
                </span>
                <span className="text-[10px] font-mono tracking-widest text-[#f4b72d]/90 uppercase leading-tight mt-1">
                  IT INFRASTRUCTURE & HARDWARE
                </span>
              </div>
            </div>

            <p className="text-[#9ca5ae] text-sm leading-relaxed max-w-sm font-normal">
              Enterprise computer hardware, high-throughput networking, next-gen firewalls, and CCTV surveillance systems built for continuous operations.
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs text-[#f4b72d]/90 font-mono">
              <ShieldCheck className="w-4 h-4 text-[#f4b72d]" />
              <span>Certified IT Solutions &amp; GST Invoicing</span>
            </div>
          </div>

          {/* Col 2: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f4b72d] font-bold">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'firewall')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Firewall Solutions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'networking')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Enterprise Networking
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'cctv-cameras')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  CCTV Surveillance
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'wifi-hotspot')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  WiFi &amp; High-Density Hotspots
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f4b72d] font-bold">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Products Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('blogs')}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Blogs &amp; Insights
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTracker}
                  className="hover:text-[#f4b72d] transition-colors cursor-pointer text-left"
                >
                  Track Order
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f4b72d] font-bold">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#f4b72d] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-500">Email</div>
                  <a
                    href="mailto:sales@lrtechnopark.com"
                    className="text-slate-300 hover:text-[#f4b72d] transition-colors"
                  >
                    sales@lrtechnopark.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#f4b72d] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-500">Phone</div>
                  <div className="text-slate-300 font-mono flex flex-col gap-0.5">
                    <a href="tel:+917339333683" className="hover:text-[#f4b72d] transition-colors">
                      +91 73393 33683
                    </a>
                    <a href="tel:+918489462856" className="hover:text-[#f4b72d] transition-colors">
                      +91 84894 62856
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#f4b72d] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs text-slate-500">Location</div>
                  <span className="text-slate-300 leading-snug">
                    Kalapatti, Coimbatore, Tamil Nadu 641048, India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Privacy, Terms */}
        <div className="mt-14 pt-8 border-t border-[#222a31] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#85909a]">
          <div>
            &copy; {new Date().getFullYear()} LR TechnoPark. CCTV • Networking • Automation • IT Infrastructure.
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#f4b72d] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>&bull;</span>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="hover:text-[#f4b72d] transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
