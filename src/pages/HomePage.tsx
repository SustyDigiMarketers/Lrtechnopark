import React, { useState } from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { TrustAndStatsSection } from '../components/home/TrustAndStatsSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { RentalSection } from '../components/home/RentalSection';
import { SoftwareSection } from '../components/home/SoftwareSection';
import { HowWeWorkSection } from '../components/home/HowWeWorkSection';
import { ProjectShowcaseSection } from '../components/home/ProjectShowcaseSection';
import { FeaturedProductsSection } from '../components/home/FeaturedProductsSection';
import { CareersSection } from '../components/home/CareersSection';
import { IndustriesSection } from '../components/home/IndustriesSection';
import { FaqSection } from '../components/home/FaqSection';
import { ContactSection } from '../components/home/ContactSection';
import { MobileBottomNav } from '../components/home/MobileBottomNav';
import { EnquiryModal } from '../components/ui/EnquiryModal';
import { PageTransition } from '../components/motion/PageTransition';
import { Product } from '../types';

interface HomePageProps {
  onNavigate: (view: string, param?: string) => void;
  onOpenTracker: () => void;
  onQuickOrder: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenTracker,
  onQuickOrder
}) => {
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryTopic, setEnquiryTopic] = useState('General Enquiry');

  const handleOpenEnquiry = (topic?: string) => {
    setEnquiryTopic(topic || 'General Enquiry');
    setEnquiryModalOpen(true);
  };

  return (
    <PageTransition className="space-y-0 bg-[var(--bg)]">
      {/* 2. Hero Section */}
      <HeroSection
        onNavigate={onNavigate}
        onOpenTracker={onOpenTracker}
        onOpenCalculator={() => handleOpenEnquiry('Pricing Calculator')}
      />

      {/* 3 & 4. Statistics Bar & Why LR TechnoPark / What We Handle */}
      <TrustAndStatsSection />

      {/* 5. Complete Technology Services */}
      <ServicesSection
        onOpenEnquiry={handleOpenEnquiry}
        onNavigate={onNavigate}
      />

      {/* 6. Technology Rental */}
      <RentalSection onOpenEnquiry={handleOpenEnquiry} />

      {/* 7. Business Software Solutions */}
      <SoftwareSection onOpenEnquiry={handleOpenEnquiry} />

      {/* 8. How We Work */}
      <HowWeWorkSection />

      {/* 9. Project Showcase */}
      <ProjectShowcaseSection />

      {/* 10. Enterprise IT Products */}
      <FeaturedProductsSection
        onNavigate={onNavigate}
        onQuickOrder={onQuickOrder}
        onOpenEnquiry={handleOpenEnquiry}
      />

      {/* 11. Careers and Application */}
      <CareersSection />

      {/* 12. Built for Every Sector / Industries */}
      <IndustriesSection onNavigate={onNavigate} />

      {/* 13. FAQ */}
      <FaqSection />

      {/* 14. Contact */}
      <ContactSection onOpenEnquiry={handleOpenEnquiry} />

      {/* 15. Mobile-Only Fixed Bottom Navigation */}
      <MobileBottomNav onOpenEnquiry={handleOpenEnquiry} />

      {/* Global Enquiry Popup Modal */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        initialTopic={enquiryTopic}
      />
    </PageTransition>
  );
};
