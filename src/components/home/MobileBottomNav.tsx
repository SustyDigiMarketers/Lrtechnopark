import React from 'react';

interface MobileBottomNavProps {
  onOpenEnquiry: (topic?: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onOpenEnquiry }) => {
  return (
    <div
      id="mobile-bottom-nav"
      className="hidden max-[650px]:flex fixed left-[12px] right-[12px] z-[80] gap-[8px]"
      style={{ bottom: 'max(12px, env(safe-area-inset-bottom))' }}
    >
      <a
        href="tel:+918489462856"
        className="flex-1 min-w-0 lrtp-btn !py-[11px] !px-[10px] !text-[12px] whitespace-nowrap"
        title="Call Technical Desk"
      >
        Call
      </a>

      <a
        href="https://wa.me/918489462856?text=Hello%20LR%20TechnoPark%2C%20I%20need%20a%20quotation."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-w-0 lrtp-btn !py-[11px] !px-[10px] !text-[12px] whitespace-nowrap"
        title="Chat on WhatsApp"
      >
        WhatsApp
      </a>

      <button
        type="button"
        onClick={() => onOpenEnquiry('Mobile Quick Enquiry')}
        className="flex-1 min-w-0 lrtp-btn !py-[11px] !px-[10px] !text-[12px] whitespace-nowrap"
        title="Submit Enquiry"
      >
        Enquiry
      </button>
    </div>
  );
};
