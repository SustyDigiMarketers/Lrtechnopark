import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Package,
  ArrowRight,
  LogOut,
  Sliders,
  Layers,
  Sun,
  Moon
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { modalBackdropVariants } from '../../animations';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
  onOpenTracker: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  onOpenTracker
}) => {
  const { user, isAuthenticated, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 1000 && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mobileMenuOpen]);

  const scrollToHomeSection = (sectionId: string) => {
    if (currentView !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        if (sectionId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
    } else {
      if (sectionId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const whatsappUrl =
    'https://wa.me/918489462856?text=Hello%20LR%20TechnoPark%2C%20I%20need%20a%20quotation.';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--surface)]/86 backdrop-blur-[18px] border-b border-[var(--line)]">
      <div className="lrtp-wrap h-[76px] max-[650px]:h-[68px] flex items-center justify-between gap-[18px] max-[650px]:gap-2">
        {/* Brand Logo on Left */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToHomeSection('home');
          }}
          className="flex items-center gap-[10px] max-[400px]:gap-2 font-black tracking-[0.08em] text-[var(--text)] shrink-0 select-none no-underline"
        >
          <div className="w-[43px] h-[43px] max-[650px]:w-[36px] max-[650px]:h-[36px] max-[400px]:w-[32px] max-[400px]:h-[32px] rounded-full bg-gradient-to-br from-[var(--gold2)] via-[var(--gold)] to-[#b57900] p-[1.5px] shrink-0 shadow-md shadow-[var(--gold)]/15 overflow-hidden flex items-center justify-center">
            <img src="/logo.png" alt="LR TechnoPark Logo" className="w-full h-full object-contain rounded-full bg-[var(--surface)] p-0.5" />
          </div>
          <span className="text-[15px] max-[650px]:text-[13.5px] max-[400px]:text-[12px] max-[400px]:tracking-[0.04em] font-black tracking-[0.08em] text-[var(--text)] whitespace-nowrap">
            LR TECHNOPARK
          </span>
        </a>

        {/* Desktop Navigation Links (Visible above 1000px) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden min-[1001px]:flex items-center gap-[18px] xl:gap-[22px] text-[13px] text-[var(--muted)]"
        >
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('home');
            }}
            className={`hover:text-[var(--gold2)] transition-colors whitespace-nowrap ${
              currentView === 'home' ? 'text-[var(--text)] font-semibold' : ''
            }`}
          >
            Home
          </a>
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('services');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Services
          </a>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('products');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Products
          </a>
          <a
            href="#rental"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('rental');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Rental
          </a>
          <a
            href="#software"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('software');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Software Solutions
          </a>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('projects');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Projects
          </a>
          <a
            href="#careers"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('careers');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Careers
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToHomeSection('contact');
            }}
            className="hover:text-[var(--gold2)] transition-colors whitespace-nowrap"
          >
            Contact
          </a>

          {/* Compact More Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setMoreDropdownOpen(true)}
            onMouseLeave={() => setMoreDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMoreDropdownOpen(!moreDropdownOpen)}
              className="inline-flex items-center gap-1 hover:text-[var(--gold2)] transition-colors whitespace-nowrap cursor-pointer py-1"
            >
              <span>More</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  moreDropdownOpen ? 'rotate-180 text-[var(--gold2)]' : ''
                }`}
              />
            </button>

            <AnimatePresence>
              {moreDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 w-56 p-2 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-2xl z-50 space-y-1 text-[13px]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('products');
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-[var(--surface2)] text-left text-[var(--muted)] hover:text-[var(--gold2)] transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span>Full Products Catalog</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('services');
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-[var(--surface2)] text-left text-[var(--muted)] hover:text-[var(--gold2)] transition-colors cursor-pointer flex items-center justify-between"
                  >
                    <span>Services &amp; SLAs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('blogs');
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-[var(--surface2)] text-left text-[var(--muted)] hover:text-[var(--gold2)] transition-colors cursor-pointer"
                  >
                    Blogs &amp; Insights
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('about');
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-[var(--surface2)] text-left text-[var(--muted)] hover:text-[var(--gold2)] transition-colors cursor-pointer"
                  >
                    About Company
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('contact');
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-[var(--surface2)] text-left text-[var(--muted)] hover:text-[var(--gold2)] transition-colors cursor-pointer"
                  >
                    Dedicated Contact Page
                  </button>

                  <div className="my-1 border-t border-[var(--line)]" />

                  <button
                    type="button"
                    onClick={() => {
                      onOpenTracker();
                      setMoreDropdownOpen(false);
                    }}
                    className="w-full px-3 py-2 rounded-xl hover:bg-[var(--surface2)] text-left text-[var(--gold)] font-semibold transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Track Order</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 max-[400px]:gap-1.5 shrink-0">
          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-[var(--surface2)] border border-[var(--line)] text-[var(--text)] hover:text-[var(--gold2)] transition-colors cursor-pointer flex items-center justify-center shadow-sm"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#ffd76a]" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* WhatsApp CTA */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="lrtp-btn max-[650px]:!px-3.5 max-[650px]:!py-2 max-[650px]:!text-xs max-[400px]:!px-3 max-[400px]:!py-1.5 max-[400px]:!text-[11.5px]"
          >
            WhatsApp
          </a>

          {/* Mobile & Tablet Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-[1001px]:hidden p-2 max-[400px]:p-1.5 rounded-full bg-[var(--surface2)] border border-[var(--line)] text-[var(--text)] cursor-pointer shrink-0"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 max-[400px]:w-4 max-[400px]:h-4" /> : <Menu className="w-5 h-5 max-[400px]:w-4 max-[400px]:h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="min-[1001px]:hidden fixed inset-x-0 top-full bg-[var(--bg)]/98 border-b border-[var(--line)] px-5 py-5 space-y-4 shadow-2xl backdrop-blur-2xl max-h-[calc(100vh-76px)] overflow-y-auto"
          >
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('home');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('services');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Services
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('products');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Products
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('rental');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Rental
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('software');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Software Solutions
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('projects');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Projects
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('careers');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Careers
              </button>
              <button
                type="button"
                onClick={() => {
                  scrollToHomeSection('contact');
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] text-left text-[var(--text)] font-bold hover:border-[var(--gold)]/40 cursor-pointer"
              >
                Contact
              </button>
            </div>

            <div className="pt-3 border-t border-[var(--line)] grid grid-cols-2 gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  onNavigate('products');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-left text-[var(--muted)] hover:text-[var(--gold2)] font-semibold cursor-pointer"
              >
                Full Catalog Page
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('services');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-left text-[var(--muted)] hover:text-[var(--gold2)] font-semibold cursor-pointer"
              >
                All Services Page
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('blogs');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-left text-[var(--muted)] hover:text-[var(--gold2)] font-semibold cursor-pointer"
              >
                Blogs
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('about');
                  setMobileMenuOpen(false);
                }}
                className="p-2.5 rounded-xl bg-[var(--surface2)] border border-[var(--line)] text-left text-[var(--muted)] hover:text-[var(--gold2)] font-semibold cursor-pointer"
              >
                Company
              </button>
            </div>

            <div className="pt-2 flex flex-col gap-2 text-xs">
              <button
                type="button"
                onClick={() => {
                  onOpenTracker();
                  setMobileMenuOpen(false);
                }}
                className="p-3 rounded-2xl bg-[var(--surface)] text-[var(--muted)] font-semibold flex items-center justify-between border border-[var(--line)] cursor-pointer"
              >
                <span>Track Order by Reference ID</span>
                <Search className="w-4 h-4 text-[var(--gold)]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
