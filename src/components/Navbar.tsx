import React, { useState, useEffect } from 'react';
import { Play, Menu, X, Sparkles, Video, ArrowRight } from 'lucide-react';
import { scrollToCourses } from '../utils/scroll';

interface NavbarProps {
  onOpenEnrollment: () => void;
  onNavigateToCourses: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnrollment, onNavigateToCourses }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock background body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Roadmap', href: '#career-wheel' },
    { label: 'Curriculum', href: '#curriculum' },
    { label: 'Courses', href: 'https://course.aaryanmedia.com' },
    { label: 'FAQ', href: '#faq' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out flex items-center ${
          scrolled
            ? 'h-16 md:h-[76px] lg:h-[78px] bg-[#070707]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl shadow-black/60'
            : 'h-16 md:h-[82px] lg:h-[94px] bg-[#070707]/40 backdrop-blur-md border-b border-white/[0.04]'
        }`}
      >
        <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-14 transition-all duration-300">
          <div className="flex items-center justify-between">
            
            {/* Logo on Left */}
            <a href="#" className="flex items-center gap-2.5 sm:gap-3.5 group relative shrink-0">
              {/* Very subtle green glow behind logo */}
              <div className="absolute -inset-1.5 bg-[#D9FF00]/20 rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div
                className={`rounded-xl bg-[#D9FF00] flex items-center justify-center text-black font-bold group-hover:scale-105 transition-all duration-300 shadow-lg shadow-[#D9FF00]/20 ${
                  scrolled
                    ? 'w-7 h-7 sm:w-8 sm:h-8 lg:w-9 lg:h-9'
                    : 'w-7 h-7 sm:w-9 sm:h-9 lg:w-11 lg:h-11'
                }`}
              >
                <Video
                  className={`fill-black transition-all duration-300 ${
                    scrolled
                      ? 'w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-4.5 lg:h-4.5'
                      : 'w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 lg:w-5.5 lg:h-5.5'
                  }`}
                />
              </div>

              <span
                className={`font-heading font-extrabold tracking-tight text-white transition-all duration-300 ${
                  scrolled
                    ? 'text-sm sm:text-base lg:text-[19px]'
                    : 'text-sm sm:text-lg lg:text-[22px]'
                }`}
              >
                Aaryan Media
              </span>
            </a>

            {/* Menu Items for Desktop */}
            <nav
              className={`hidden md:flex items-center bg-[#0D0D0D]/80 backdrop-blur-xl border border-white/[0.08] shadow-lg shadow-black/30 rounded-full transition-all duration-300 ${
                scrolled
                  ? 'md:gap-6 lg:gap-8 md:px-5 lg:px-7 md:py-2 lg:py-2.5'
                  : 'md:gap-7 lg:gap-10 md:px-6 lg:px-9 md:py-2.5 lg:py-3.5'
              }`}
            >
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    if (link.href.startsWith('http')) {
                      e.preventDefault();
                      window.location.href = link.href;
                    }
                  }}
                  className="text-xs md:text-[13px] lg:text-[15px] font-medium text-[#B8BBC5] hover:text-[#D9FF00] transition-colors relative py-0.5 group cursor-pointer"
                >
                  <span>{link.label}</span>
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D9FF00] rounded-full group-hover:w-full transition-all duration-200" />
                </a>
              ))}
            </nav>

            {/* Clean Accent CTA Button on Right (Desktop) */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <button
                onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
                className={`accent-btn animate-glow-loop rounded-full font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D9FF00]/20 hover:shadow-[0_0_28px_rgba(217,255,0,0.45)] transition-all duration-300 ${
                  scrolled
                    ? 'md:h-[44px] lg:h-[46px] md:px-5 lg:px-7 md:text-xs lg:text-[13px]'
                    : 'md:h-[46px] lg:h-[50px] md:px-6 lg:px-8 md:text-xs lg:text-[14px]'
                }`}
              >
                <span>START LEARNING</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Header Right Controls: Login Button on Left side of Menu Trigger */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
                className="px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-white hover:text-[#D9FF00] text-xs font-bold transition-all cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 rounded-xl bg-[#0D0D0D] border border-white/[0.08] text-[#B8BBC5] hover:text-white cursor-pointer"
                aria-label="Open Navigation Menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-0 left-0 w-screen h-[100dvh] bg-[#070707] z-[9999] md:hidden flex flex-col justify-between p-6 sm:p-8 animate-in fade-in duration-200 overflow-y-auto">
          {/* Top Header inside Overlay */}
          <div className="flex items-center justify-between w-full pb-6 border-b border-white/10 shrink-0">
            <a 
              href="#" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg bg-[#D9FF00] flex items-center justify-center text-black font-bold">
                <Video className="w-4 h-4 fill-black" />
              </div>
              <span className="font-heading font-extrabold text-base tracking-tight text-white">
                Aaryan Media
              </span>
            </a>

            {/* Close Button in Top-Right Corner */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-full bg-white/[0.08] border border-white/15 text-white hover:bg-white/20 transition-colors cursor-pointer"
              aria-label="Close Navigation Menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links in Vertical Stack (28px spacing) */}
          <nav className="flex flex-col space-y-7 my-auto py-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.href.startsWith('http')) {
                    e.preventDefault();
                    window.location.href = link.href;
                  }
                }}
                className="text-2xl font-bold text-white hover:text-[#D9FF00] transition-colors flex items-center justify-between group cursor-pointer"
              >
                <span>{link.label}</span>
                <span className="text-[#D9FF00] text-sm opacity-60 group-hover:opacity-100 transition-opacity">→</span>
              </a>
            ))}
          </nav>

          {/* Bottom Action Section */}
          <div className="pt-6 border-t border-white/10 space-y-4 shrink-0">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer');
              }}
              className="w-full accent-btn animate-glow-loop h-[40px] rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-[#D9FF00]/20"
            >
              <span>START LEARNING</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-center text-xs text-[#7A7A7A]">
              12 Weeks Live & Recorded • Mentorship Included
            </p>
          </div>
        </div>
      )}
    </>
  );
};

