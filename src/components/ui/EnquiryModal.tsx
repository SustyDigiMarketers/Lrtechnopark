import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Phone, Mail, User, Building, Loader2 } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
  initialMessage?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  initialTopic = 'General Technology Quotation',
  initialMessage = ''
}) => {
  const { showToast } = useNotification();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [message, setMessage] = useState(initialMessage);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [enquiryId, setEnquiryId] = useState('');

  // Sync initialTopic/initialMessage when modal opens
  useEffect(() => {
    if (isOpen) {
      setTopic(initialTopic);
      if (initialMessage && !message) {
        setMessage(initialMessage);
      }
      setIsSuccess(false);
    }
  }, [isOpen, initialTopic, initialMessage]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || isSuccess) return;

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      showToast('Missing Fields', 'Please provide your full name, phone number, and email address.', 'warning');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      showToast('Invalid Phone', 'Please enter a valid phone number.', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          company: company.trim(),
          subject: topic.trim() || 'General Technology Enquiry',
          serviceInterest: topic.trim() || 'General Technology Enquiry',
          message: message.trim() || `Enquiry for ${topic.trim()}`
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const confirmedId = data.enquiryId || 'LRTP-ENQ-' + Date.now().toString().slice(-6);
        setEnquiryId(confirmedId);
        setIsSuccess(true);
        showToast('Enquiry Received', `Your enquiry reference is ${confirmedId}. Our engineering team will contact you.`, 'success');
      } else {
        showToast('Submission Issue', data.error || 'Failed to submit enquiry. Please call or WhatsApp us directly.', 'error');
      }
    } catch {
      showToast('Connection Error', 'Unable to transmit enquiry. Please reach out via WhatsApp at +91 84894 62856.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFormAndClose = () => {
    setIsSuccess(false);
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => !isSubmitting && resetFormAndClose()}
          className="fixed inset-0 bg-[var(--modal-backdrop)] backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Request Quotation and Advisory"
          initial={{ opacity: 0, scale: 0.95, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 16 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="relative w-full max-w-lg rounded-3xl bg-[var(--surface)] border border-[var(--line)] shadow-2xl overflow-hidden z-10 text-[var(--text)]"
        >
          {/* Header Banner */}
          <div className="relative px-6 py-5 border-b border-[var(--line)] bg-[var(--surface2)] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[var(--surface)] border border-[var(--gold)]/40 flex items-center justify-center text-[var(--gold2)] font-mono text-xs font-bold">
                LR
              </div>
              <div>
                <h3 className="text-base font-bold text-[var(--text)] leading-tight">
                  {isSuccess ? 'Enquiry Confirmed' : 'Request Quotation & Advisory'}
                </h3>
                <p className="text-xs text-[var(--muted)] font-mono mt-0.5">
                  LR TECHNO PARK • COIMBATORE
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={resetFormAndClose}
              disabled={isSubmitting}
              className="p-2 rounded-xl text-[var(--muted)] hover:text-[var(--text)] hover:bg-[var(--surface)] transition-colors cursor-pointer disabled:opacity-50"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {isSuccess ? (
              <div className="py-6 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-[var(--ico-bg)] border border-[var(--gold)]/30 flex items-center justify-center mx-auto text-[var(--gold2)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-[var(--text)]">Enquiry Registered Successfully</h4>
                  <p className="text-xs text-[var(--muted)] max-w-xs mx-auto leading-relaxed">
                    Our technical coordinator will review your requirements and reach out with a detailed proposal.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] inline-block text-left w-full max-w-xs">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-[var(--muted)]">Reference Ticket ID</div>
                  <div className="text-sm font-bold font-mono text-[var(--gold2)] mt-0.5">{enquiryId}</div>
                  <div className="text-[11px] text-[var(--muted)] mt-2 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>Synchronized to Enterprise System</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                  <a
                    href={`https://wa.me/918489462856?text=${encodeURIComponent(`Hello LR TechnoPark, I submitted enquiry ref ${enquiryId} regarding: ${topic}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lrtp-btn !rounded-xl !py-2.5 !px-5 !text-xs"
                  >
                    <span>Instant Update on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetFormAndClose}
                    className="px-5 py-2.5 rounded-xl bg-[var(--surface2)] hover:bg-[var(--surface-hover)] border border-[var(--line)] text-[var(--text)] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Topic Pill */}
                <div className="p-3 rounded-2xl bg-[var(--surface2)] border border-[var(--line)] flex items-center justify-between text-xs">
                  <span className="text-[var(--muted)]">Selected Category:</span>
                  <span className="font-bold text-[var(--gold2)] truncate max-w-[240px]">{topic}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--muted)]">
                      Full Name <span className="text-[var(--gold)]">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-hidden focus:border-[var(--gold)] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--muted)]">
                      Phone Number <span className="text-[var(--gold)]">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98400 12345"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-hidden focus:border-[var(--gold)] transition-colors font-mono"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--muted)]">
                      Corporate Email <span className="text-[var(--gold)]">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-hidden focus:border-[var(--gold)] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Organization / Company */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-[var(--muted)]">
                      Company / Organization
                    </label>
                    <div className="relative">
                      <Building className="w-4 h-4 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name (optional)"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-hidden focus:border-[var(--gold)] transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Requirement Message */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-medium text-[var(--muted)]">
                    Requirement Details / Quantity / Project Scope
                  </label>
                  <div className="relative">
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Specify requirements, estimated duration, site location or technical specifications..."
                      className="w-full p-3 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-xs text-[var(--text)] placeholder-[var(--muted)]/60 focus:outline-hidden focus:border-[var(--gold)] transition-colors resize-none leading-relaxed"
                    />
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="lrtp-btn flex-1 !rounded-xl !py-3 !px-4 !text-xs disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Transmitting Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Submit Technical Enquiry</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/918489462856?text=${encodeURIComponent(`Hello LR TechnoPark, I need a quotation for ${topic}.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-4 rounded-xl bg-[var(--surface2)] hover:bg-[var(--surface-hover)] border border-[var(--line)] text-[var(--gold2)] font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer text-center"
                  >
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>

                <div className="text-[11px] text-[var(--muted)] text-center pt-1">
                  Immediate dispatch to engineering desk • No spam guaranteed
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
