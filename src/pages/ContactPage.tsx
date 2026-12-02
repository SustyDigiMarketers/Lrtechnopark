import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useNotification } from '../context/NotificationContext';
import { PageTransition } from '../components/motion/PageTransition';
import { SectionHeader } from '../components/ui/SectionHeader';

export const ContactPage: React.FC<{ initialSubject?: string }> = ({
  initialSubject = ''
}) => {
  const { showToast } = useNotification();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    topic: initialSubject
      ? `Inquiry regarding ${initialSubject}`
      : 'Computer Hardware & Network Infrastructure Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedEnquiryId, setSubmittedEnquiryId] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast(
        'Missing Fields',
        'Please provide your name, email, and inquiry details.',
        'warning'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          company: formData.company,
          subject: formData.topic,
          serviceInterest: formData.topic,
          message: formData.message
        })
      });

      const resData = await res.json();

      if (res.ok && resData.success) {
        setIsSuccess(true);
        setSubmittedEnquiryId(resData.enquiryId || resData.data?.enquiryId || 'LRTP-CON-2026-CONFIRMED');
        showToast(
          'Inquiry Transmitted',
          `Your enquiry (${resData.enquiryId || 'Logged'}) has been logged and synced to Google Sheets.`,
          'success'
        );
      } else {
        showToast(
          'Submission Failed',
          'Submission failed. Please try again or contact our team directly.',
          'error'
        );
      }
    } catch {
      showToast(
        'Submission Failed',
        'Submission failed. Please try again or contact our team directly.',
        'error'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition className="pt-32 pb-24 bg-[var(--bg)] min-h-screen text-[var(--text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <SectionHeader
          indexTag="[ ADVISORY // 2026 ]"
          badge="IT SOLUTIONS & HARDWARE DESK"
          title="Connect with Solutions"
          highlightText="Architects & Engineers"
          description="Whether you need physical computer hardware, firewall deployment, CCTV surveillance setups, or high-density campus WiFi infrastructure."
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          {/* Left Column: Direct Telemetry & Locations (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl space-y-6">
              <h3 className="text-lg font-bold text-[var(--text)]">
                Direct Enterprise Communications
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)]">
                  <Phone className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[var(--text)]">
                      Technical Hotline &amp; Onsite Dispatch
                    </div>
                    <div className="text-[var(--muted)] font-mono mt-0.5">
                      +91 73393 33683 / +91 84894 62856
                    </div>
                    <div className="text-[10px] text-[var(--gold2)] font-mono font-semibold mt-1">
                      Guaranteed &lt; 2 business hours response
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)]">
                  <Mail className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[var(--text)]">
                      Procurement &amp; Hardware Quotes
                    </div>
                    <div className="text-[var(--muted)] font-mono mt-0.5">
                      sales@lrtechnopark.com
                    </div>
                    <div className="text-[10px] text-[var(--gold2)] font-mono font-semibold mt-1">
                      Direct quote &amp; GST invoice verification
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)]">
                  <MapPin className="w-4 h-4 text-[var(--gold)] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[var(--text)]">
                      Corporate Headquarters &amp; Hardware Hub
                    </div>
                    <div className="text-[var(--muted)] mt-0.5 leading-relaxed">
                      Kalapatti, Coimbatore, Tamil Nadu 641048, India
                    </div>
                  </div>
                </div>
              </div>

              {/* SLA Guarantee Box */}
              <div className="p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--gold)]/30 flex items-center gap-3 text-xs text-[var(--text-soft)]">
                <ShieldCheck className="w-5 h-5 text-[var(--gold)] shrink-0" />
                <span className="font-normal">
                  All enterprise communications and quotes are recorded with strict data privacy and logged to Google Sheets for immediate response tracking.
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation & Message Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-10 rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-xl">
              {isSuccess ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[var(--badge-emerald-bg)] border border-[var(--badge-emerald-border)] text-[var(--badge-emerald-text)] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text)]">
                    Inquiry Successfully Logged &amp; Dispatched
                  </h3>
                  <div className="inline-block px-3 py-1 bg-[var(--badge-amber-bg)] border border-[var(--badge-amber-border)] rounded-full font-mono text-xs font-bold text-[var(--gold2)]">
                    Enquiry ID: {submittedEnquiryId}
                  </div>
                  <p className="text-xs text-[var(--muted)] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[var(--text)]">{formData.name}</strong>. A
                    dedicated Senior Solutions Architect has been assigned to your
                    enquiry and will contact you within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSuccess(false);
                      setSubmittedEnquiryId('');
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        company: '',
                        topic: 'Computer Hardware & Network Infrastructure Inquiry',
                        message: ''
                      });
                    }}
                    className="mt-4 px-6 py-2.5 rounded-full bg-[var(--surface2)] hover:bg-[var(--surface-hover)] border border-[var(--line)] text-[var(--text)] text-xs font-semibold cursor-pointer transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-[var(--line)] pb-3 mb-4">
                    <h3 className="text-xl font-bold text-[var(--text)]">
                      Request IT Solutions &amp; Hardware Quote
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-0.5">
                      Directly connect with solutions engineering leads
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="e.g. Rachel Jenkins"
                        className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                        Corporate Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="rachel.jenkins@company.com"
                        className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                        Company / Organization *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) =>
                          setFormData({ ...formData, company: e.target.value })
                        }
                        placeholder="Acme Technologies Ltd"
                        className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                        Phone / Mobile
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98400 00000"
                        className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Project Area / Primary Topic *
                    </label>
                    <select
                      value={formData.topic}
                      onChange={(e) =>
                        setFormData({ ...formData, topic: e.target.value })
                      }
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text)] focus:outline-none focus:border-[var(--gold)]"
                    >
                      <option value="Computer Hardware & Network Infrastructure Inquiry">
                        Computer Hardware &amp; Workstations
                      </option>
                      <option value="Perimeter Firewall & UTM Security Solution">
                        Perimeter Firewall &amp; Network Security
                      </option>
                      <option value="Commercial 4K CCTV Surveillance Setup">
                        Commercial 4K CCTV Surveillance System
                      </option>
                      <option value="High-Density Campus WiFi 6/7 Deployment">
                        High-Density Campus WiFi 6/7 Deployment
                      </option>
                      <option value="Custom Server Rack & Structured Cabling Architecture">
                        Custom Server Rack &amp; Structured Cabling
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-soft)] mb-1">
                      Project Scope &amp; Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Please describe estimated workstation counts, target building dimensions, bandwidth goals, or desired timeline..."
                      className="w-full bg-[var(--surface2)] border border-[var(--line)] rounded-xl p-3.5 text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-none focus:border-[var(--gold)]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="lrtp-btn w-full !py-3.5 !text-xs disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        Logging &amp; Syncing...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Enterprise Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
