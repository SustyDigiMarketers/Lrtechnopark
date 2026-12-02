import React, { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export const CareersSection: React.FC = () => {
  const { showToast } = useNotification();
  const [selectedRole, setSelectedRole] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [experience, setExperience] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const jobs = [
    {
      id: 'job-1',
      title: 'Network / IT Support Technician',
      tag: 'Full Time',
      desc: 'LAN, Wi-Fi, switches, routers, troubleshooting and site support.'
    },
    {
      id: 'job-2',
      title: 'CCTV Installation Technician',
      tag: 'Field Role',
      desc: 'Camera installation, cabling, NVR configuration and service visits.'
    },
    {
      id: 'job-3',
      title: 'Automation / Access Technician',
      tag: 'Technical',
      desc: 'Automatic door, access and building technology installation/support.'
    }
  ];

  const handleApplyClick = (jobTitle: string) => {
    setSelectedRole(jobTitle);
    setSubmitted(false);
    const nameInput = document.getElementById('jname') as HTMLInputElement | null;
    const panel = document.getElementById('career-form-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => nameInput?.focus(), 300);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (!selectedRole) {
      showToast('Select Role', 'Please select the technical role you are applying for.', 'warning');
      return;
    }

    if (!trimmedName || !trimmedPhone || !trimmedEmail) {
      showToast('Required Fields', 'Please provide your full name, phone number and email.', 'warning');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      showToast('Invalid Email', 'Please enter a valid email address.', 'warning');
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
          company: 'Career Applicant',
          subject: `Career Application: ${selectedRole}`,
          serviceInterest: `Careers - ${selectedRole}`,
          message: `Position Applied: ${selectedRole}\nExperience/Profile: ${experience.trim() || 'N/A'}`
        })
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitted(true);
        showToast('Application Sent', 'Thank you! Your application has been received and logged.', 'success');
      } else {
        showToast('Application Error', data.error || 'Failed to submit. You can also apply via WhatsApp.', 'error');
      }
    } catch {
      showToast('Error', 'Unable to submit application right now. Please apply via WhatsApp.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsAppText = encodeURIComponent(
    `Hello LR TechnoPark, I want to apply for the role: ${selectedRole || 'Technical Role'}\nName: ${fullName || '[Name]'}\nPhone: ${phone || '[Phone]'}\nEmail: ${email || '[Email]'}\nProfile: ${experience || '[Experience details]'}`
  );

  return (
    <section id="careers" className="lrtp-section-dark text-[var(--text)]">
      <div className="lrtp-wrap">
        <div className="grid grid-cols-[1.15fr_0.85fr] max-[1000px]:grid-cols-1 gap-[22px] items-start">
          {/* Left Column: Careers Info & Job Listings */}
          <div>
            <div className="lrtp-head !mb-[28px]">
              <div className="lrtp-eyebrow">Careers</div>
              <h2>Build your career with LR TechnoPark.</h2>
              <p>
                Technical roles for people who enjoy field installation, networking, security systems and IT infrastructure.
              </p>
            </div>

            <div className="grid gap-[13px]">
              {jobs.map((job) => (
                <div
                  key={job.id}
                  className="border border-[var(--line)] bg-[var(--surface-card)] rounded-[18px] p-[20px] hover:border-[var(--card-hover-border)] transition-colors"
                >
                  <div className="flex justify-between items-start gap-[10px]">
                    <h3 className="text-[18px] font-bold text-[var(--text)] m-0">
                      {job.title}
                    </h3>
                    <span className="text-[11px] border border-[var(--line-strong)] rounded-full px-[9px] py-[5px] text-[var(--gold2)] shrink-0 font-semibold">
                      {job.tag}
                    </span>
                  </div>
                  <p className="text-[var(--muted)] text-[14px] my-[8px] leading-[1.55]">
                    {job.desc}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleApplyClick(job.title)}
                    className="lrtp-btn mt-[12px]"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Application Form Panel */}
          <div
            id="career-form-panel"
            className="border border-[var(--line)] rounded-[24px] bg-[var(--surface-card)] p-[25px]"
          >
            <div className="lrtp-eyebrow">Job application</div>
            <h3 className="text-[27px] font-extrabold text-[var(--text)] mt-2 mb-4 leading-tight">
              Apply for a technical role
            </h3>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[var(--ico-bg)] border border-[var(--gold)]/30 flex items-center justify-center mx-auto text-[var(--gold2)]">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-[var(--text)]">Application Received</h4>
                <p className="text-xs text-[var(--muted)] leading-relaxed max-w-xs mx-auto">
                  We have received your application for <span className="text-[var(--gold2)] font-semibold">{selectedRole}</span> and logged it to our system.
                </p>
                <div className="flex flex-col gap-2 pt-2">
                  <a
                    href={`https://wa.me/918489462856?text=${whatsAppText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="lrtp-btn w-full"
                  >
                    Send Details via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setExperience('');
                    }}
                    className="lrtp-btn-ghost w-full"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="grid gap-[12px]">
                <input
                  id="jname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full name"
                  className="w-full p-[13px] rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--text)] text-[14px] placeholder-[var(--muted)]/70 focus:outline-hidden focus:border-[var(--gold)]"
                />
                <input
                  id="jphone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number"
                  className="w-full p-[13px] rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--text)] text-[14px] placeholder-[var(--muted)]/70 focus:outline-hidden focus:border-[var(--gold)]"
                />
                <input
                  id="jemail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full p-[13px] rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--text)] text-[14px] placeholder-[var(--muted)]/70 focus:outline-hidden focus:border-[var(--gold)]"
                />
                <select
                  id="jrole"
                  required
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full p-[13px] rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--text)] text-[14px] focus:outline-hidden focus:border-[var(--gold)] cursor-pointer"
                >
                  <option value="">Select role</option>
                  {jobs.map((j) => (
                    <option key={j.id} value={j.title} className="bg-[var(--surface)] text-[var(--text)]">
                      {j.title}
                    </option>
                  ))}
                </select>
                <textarea
                  id="jmsg"
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  placeholder="Experience / short profile"
                  className="w-full p-[13px] rounded-[12px] border border-[var(--input-border)] bg-[var(--input-bg)] text-[var(--text)] text-[14px] min-h-[105px] placeholder-[var(--muted)]/70 focus:outline-hidden focus:border-[var(--gold)]"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="lrtp-btn w-full disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <span>Submit Application</span>
                  )}
                </button>
                <a
                  href={`https://wa.me/918489462856?text=${whatsAppText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lrtp-btn-ghost w-full text-[13px]"
                >
                  Apply via WhatsApp
                </a>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
