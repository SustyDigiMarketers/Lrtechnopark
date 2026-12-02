import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import {
  Layers,
  Network,
  ShieldCheck,
  Headphones,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Shield,
  Wifi,
  Calendar,
  X
} from 'lucide-react';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeader } from '../components/ui/SectionHeader';
import { TechBadge } from '../components/ui/TechBadge';
import { useNotification } from '../context/NotificationContext';

interface ServicesPageProps {
  initialCategory?: string;
  onNavigate: (view: string, param?: string) => void;
  onOpenContact: (serviceName?: string) => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Shield,
  Network,
  ShieldCheck,
  Wifi,
  Layers,
  Headphones,
  Sparkles
};

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenContact
}) => {
  const { showToast } = useNotification();
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState<{ id: string; service: string } | null>(null);

  const [bookingForm, setBookingForm] = useState({
    customerName: '',
    company: '',
    email: '',
    phone: '',
    service: 'Firewall & Network Security',
    preferredDate: '',
    preferredTime: '10:00 AM - 01:00 PM',
    location: '',
    requirements: ''
  });

  const handleOpenBooking = (serviceName: string) => {
    setBookingForm((prev) => ({
      ...prev,
      service: serviceName
    }));
    setBookingConfirmed(null);
    setBookingModalOpen(true);
  };

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && bookingModalOpen) {
        setBookingModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [bookingModalOpen]);

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingForm.customerName || !bookingForm.email || !bookingForm.phone || !bookingForm.preferredDate || !bookingForm.location) {
      showToast('Required Fields', 'Please fill in name, email, phone, preferred date, and location.', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/service-bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingForm)
      });

      const resData = await res.json();
      if (res.ok && resData.success) {
        setBookingConfirmed({
          id: resData.bookingId || resData.data?.bookingId || 'LRTP-SVC-2026-CONFIRMED',
          service: bookingForm.service
        });
        showToast(
          'Service Scheduled',
          `Booking ${resData.bookingId || ''} confirmed and dispatched to Service Bookings Google Sheet.`,
          'success'
        );
      } else {
        showToast(
          'Booking Failed',
          'Submission failed. Please try again or contact our team directly.',
          'error'
        );
      }
    } catch {
      showToast(
        'Booking Failed',
        'Submission failed. Please try again or contact our team directly.',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition className="pt-32 pb-24 bg-[var(--bg)] min-h-screen text-[var(--text)]">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <SectionHeader
          indexTag="[ SERVICES // 2026 ]"
          badge="MANAGED IT & INFRASTRUCTURE"
          title="Infrastructure & Deployment Services."
          highlightText=""
          description="End-to-end installation, structured cabling, surveillance systems, and 24/7 SLA-backed managed network engineering."
        />
      </div>

      {/* Services List with Rich Frameworks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {servicesData.map((service, index) => {
          const Icon = ICON_MAP[service.icon] || Layers;
          const isReversed = index % 2 !== 0;

          return (
            <div
              key={service.id}
              id={service.slug}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 sm:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl hover:shadow-2xl hover:border-[var(--gold)]/50 transition-all"
            >
              {/* Service Info (7 cols) */}
              <div
                className={`space-y-6 ${
                  isReversed ? 'lg:col-span-7 lg:order-2' : 'lg:col-span-7'
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--ico-bg)] border border-[var(--gold)]/25 flex items-center justify-center text-[var(--gold2)]">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase text-[var(--gold2)] tracking-wider">
                      SERVICE PRACTICE 0{index + 1}
                    </span>
                    <h2 className="text-2xl font-black text-[var(--text)]">{service.name}</h2>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-soft)] leading-relaxed font-normal">
                  {service.shortDescription}
                </p>

                {/* Capabilities */}
                <div className="space-y-2.5">
                  <h4 className="text-xs uppercase tracking-wider text-[var(--muted)] font-bold font-mono">
                    CORE DELIVERABLES &amp; SERVICE HIGHLIGHTS
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {service.capabilities.map((cap, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 p-2.5 rounded-2xl bg-[var(--surface2)] border border-[var(--line)]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--gold2)] shrink-0 mt-0.5" />
                        <span className="text-[var(--text)] font-semibold">{cap}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2">
                  <span className="text-xs text-[var(--muted)] font-mono">Hardware &amp; Tech:</span>
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-[var(--surface2)] text-[var(--text-soft)] text-[11px] font-mono border border-[var(--line)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action CTA */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenBooking(service.name)}
                    className="lrtp-btn !px-6 !py-3 !text-xs"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book {service.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenContact(service.name)}
                    className="lrtp-btn-ghost !px-5 !py-3 !text-xs"
                  >
                    <span>Request Custom Scope Quote</span>
                  </button>
                </div>
              </div>

              {/* Delivery Steps Blueprint (5 cols) */}
              <div
                className={`space-y-3 ${
                  isReversed ? 'lg:col-span-5 lg:order-1' : 'lg:col-span-5'
                }`}
              >
                <div className="p-6 sm:p-7 rounded-3xl bg-[var(--surface2)] border border-[var(--line)] space-y-4">
                  <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                    <span className="text-xs font-mono font-bold text-[var(--text)] uppercase tracking-wider">
                      DELIVERY METHODOLOGY
                    </span>
                    <TechBadge variant="blue" size="sm">
                      CERTIFIED ENGINEERS
                    </TechBadge>
                  </div>

                  <div className="space-y-3">
                    {service.processSteps.map((step) => (
                      <div key={step.stepNumber} className="flex items-start gap-3 text-xs">
                        <div className="w-7 h-7 rounded-xl bg-[var(--surface)] border border-[var(--gold)]/30 flex items-center justify-center text-[11px] font-bold text-[var(--gold2)] shrink-0 shadow-xs font-mono">
                          {step.stepNumber}
                        </div>
                        <div>
                          <div className="font-bold text-[var(--text)]">{step.phase}</div>
                          <div className="text-[11px] text-[var(--muted)] mt-0.5 leading-snug">
                            {step.outcome}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Service Booking Modal */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[var(--modal-backdrop)] backdrop-blur-xs">
          <div className="relative w-full max-w-xl bg-[var(--surface)] rounded-3xl p-6 sm:p-8 shadow-2xl border border-[var(--line)] max-h-[90vh] overflow-y-auto text-[var(--text)]">
            <button
              type="button"
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface2)] transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingConfirmed ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[var(--badge-emerald-bg)] border border-[var(--badge-emerald-border)] text-[var(--badge-emerald-text)] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[var(--text)]">
                  Service Booking Confirmed
                </h3>
                <div className="inline-block px-3 py-1 bg-[var(--badge-amber-bg)] border border-[var(--badge-amber-border)] rounded-full font-mono text-xs font-bold text-[var(--gold2)]">
                  Booking Reference: {bookingConfirmed.id}
                </div>
                <p className="text-xs text-[var(--muted)] max-w-md mx-auto leading-relaxed">
                  Your booking for <strong className="text-[var(--text)]">{bookingConfirmed.service}</strong> has been logged and synced to our service operations pipeline. A certified field engineer will contact you prior to arrival.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBookingModalOpen(false);
                    setBookingConfirmed(null);
                  }}
                  className="lrtp-btn !px-6 !py-2.5 !text-xs"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div className="border-b border-[var(--line)] pb-3">
                  <TechBadge variant="blue" size="sm">
                    SERVICE DISPATCH
                  </TechBadge>
                  <h3 className="text-xl font-bold text-[var(--text)] mt-2">
                    Schedule On-Site Service &amp; Deployment
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    Book certified technicians for installation, configuration, and testing.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingForm.customerName}
                      onChange={(e) => setBookingForm({ ...bookingForm, customerName: e.target.value })}
                      placeholder="e.g. Anand Kumar"
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Company / Facility Name
                    </label>
                    <input
                      type="text"
                      value={bookingForm.company}
                      onChange={(e) => setBookingForm({ ...bookingForm, company: e.target.value })}
                      placeholder="e.g. Apex Tech Park"
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={bookingForm.email}
                      onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                      placeholder="anand@apex.example"
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={bookingForm.phone}
                      onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                      placeholder="+91 98400 12345"
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                    Select Service Category *
                  </label>
                  <select
                    value={bookingForm.service}
                    onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                    className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] focus:outline-none focus:border-[var(--gold)]"
                  >
                    <option value="Firewall & Network Security">Firewall &amp; Network Security</option>
                    <option value="Networking & Infrastructure">Networking &amp; Infrastructure</option>
                    <option value="CCTV Cameras & Surveillance Systems">CCTV Cameras &amp; Surveillance Systems</option>
                    <option value="WiFi & Hotspot Solutions">WiFi &amp; Hotspot Solutions</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      value={bookingForm.preferredDate}
                      onChange={(e) => setBookingForm({ ...bookingForm, preferredDate: e.target.value })}
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Preferred Time Window
                    </label>
                    <select
                      value={bookingForm.preferredTime}
                      onChange={(e) => setBookingForm({ ...bookingForm, preferredTime: e.target.value })}
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] focus:outline-none focus:border-[var(--gold)]"
                    >
                      <option value="09:00 AM - 12:00 PM">09:00 AM - 12:00 PM (Morning Slot)</option>
                      <option value="12:00 PM - 03:00 PM">12:00 PM - 03:00 PM (Afternoon Slot)</option>
                      <option value="03:00 PM - 06:00 PM">03:00 PM - 06:00 PM (Evening Slot)</option>
                      <option value="Flexible / Full Day">Flexible / Full Day Site Visit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                    Site Location Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={bookingForm.location}
                    onChange={(e) => setBookingForm({ ...bookingForm, location: e.target.value })}
                    placeholder="Floor / Building / Tech Park / City"
                    className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3 py-2 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                    Requirements &amp; Equipment Details
                  </label>
                  <textarea
                    rows={3}
                    value={bookingForm.requirements}
                    onChange={(e) => setBookingForm({ ...bookingForm, requirements: e.target.value })}
                    placeholder="Describe specific devices, port counts, camera locations, or cable run details..."
                    className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl p-3 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="lrtp-btn w-full !py-3.5 !text-xs disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Registering Service Booking...</span>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4" />
                      <span>Confirm &amp; Schedule Service Booking</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </PageTransition>
  );
};
