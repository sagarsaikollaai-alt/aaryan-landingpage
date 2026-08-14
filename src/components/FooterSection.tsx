import React, { useState, useEffect } from 'react';
import { Youtube, Instagram, Mail, X, Shield, FileText, RotateCcw, Send, PhoneCall, Clock, MapPin, ExternalLink } from 'lucide-react';

export const FooterSection: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | 'refund' | 'delivery' | 'contact' | null>(null);

  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModal]);

  return (
    <footer className="bg-[#070707] border-t border-white/[0.08] pt-10 sm:pt-14 pb-8 sm:pb-10 text-[#B8BBC5] text-xs relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 2 Columns: Company & Contact */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 pb-8 sm:pb-10 border-b border-white/[0.06]">
          
          {/* Column 1: Company */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#D9FF00] text-black flex items-center justify-center font-bold text-xs">
                AM
              </div>
              <span className="font-heading font-extrabold text-base text-white tracking-tight">
                Aaryan Media
              </span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed max-w-md font-normal">
              Premium video editing mastery and cohort program for ambitious creators and editors in telugu. Digital educational courses with instant online portal access.
            </p>
          </div>

          {/* Column 2: Contact & Socials */}
          <div className="space-y-4 text-left md:text-right flex flex-col md:items-end justify-between">
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Customer Support</h4>
              <button
                onClick={() => setActiveModal('contact')}
                className="inline-flex items-center gap-2 text-zinc-300 hover:text-[#D9FF00] transition-colors cursor-pointer text-left md:text-right"
              >
                <Mail className="w-4 h-4 text-[#D9FF00]" />
                <span>contact@aaryanmedia.com</span>
              </button>
            </div>

            <div className="flex items-center gap-3 pt-2 md:pt-0">
              <a 
                href="https://www.youtube.com/@sagarsaikolla" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:bg-[#D9FF00] hover:text-black hover:border-[#D9FF00] transition-colors text-white"
                title="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a 
                href="https://www.instagram.com/sagarsai.kolla/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center hover:bg-[#D9FF00] hover:text-black hover:border-[#D9FF00] transition-colors text-white"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Minimal Copyright & Policy Navigation Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-normal">
          <p>© {new Date().getFullYear()} Aaryan Media. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 justify-center sm:justify-end text-xs">
            <button
              onClick={() => setActiveModal('privacy')}
              className="hover:text-zinc-300 transition-colors cursor-pointer focus:outline-none"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActiveModal('terms')}
              className="hover:text-zinc-300 transition-colors cursor-pointer focus:outline-none"
            >
              Terms &amp; Conditions
            </button>
            <button
              onClick={() => setActiveModal('refund')}
              className="hover:text-zinc-300 transition-colors cursor-pointer focus:outline-none"
            >
              Refund Policy
            </button>
            <button
              onClick={() => setActiveModal('delivery')}
              className="hover:text-zinc-300 transition-colors cursor-pointer focus:outline-none"
            >
              Digital Delivery
            </button>
            <button
              onClick={() => setActiveModal('contact')}
              className="hover:text-zinc-300 transition-colors cursor-pointer focus:outline-none"
            >
              Contact Us
            </button>
          </div>
        </div>

      </div>

      {/* MODAL POPUPS FOR POLICIES */}
      {activeModal && (
        <div 
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
        >
          <div className="relative w-full max-w-xl max-h-[85vh] flex flex-col bg-[#121212] border-2 border-[#D9FF00]/50 rounded-[20px] p-5 sm:p-7 text-left shadow-[0_0_40px_rgba(217,255,0,0.25)] text-zinc-300">
            {/* Close Button Top Right */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-[#D9FF00] hover:text-black transition-colors flex items-center justify-center text-white cursor-pointer z-10"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3.5 pb-4 border-b border-white/10 shrink-0 pr-8">
              <div className="w-11 h-11 rounded-xl bg-[#070707] border border-[#D9FF00]/40 text-[#D9FF00] flex items-center justify-center shrink-0 shadow-md">
                {activeModal === 'privacy' && <Shield className="w-5 h-5 text-[#D9FF00]" />}
                {activeModal === 'terms' && <FileText className="w-5 h-5 text-[#D9FF00]" />}
                {activeModal === 'refund' && <RotateCcw className="w-5 h-5 text-[#D9FF00]" />}
                {activeModal === 'delivery' && <Send className="w-5 h-5 text-[#D9FF00]" />}
                {activeModal === 'contact' && <PhoneCall className="w-5 h-5 text-[#D9FF00]" />}
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white font-heading leading-tight">
                  {activeModal === 'privacy' && 'Privacy Policy'}
                  {activeModal === 'terms' && 'Terms & Conditions'}
                  {activeModal === 'refund' && 'Refund & Cancellation Policy'}
                  {activeModal === 'delivery' && 'Digital Delivery & Shipping Policy'}
                  {activeModal === 'contact' && 'Contact Us & Business Info'}
                </h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {activeModal === 'contact' ? 'Aaryan Media • Customer Support' : 'Last updated: August 2026'}
                </p>
              </div>
            </div>

            {/* Modal Body - Scrollable */}
            <div className="overflow-y-auto pr-1 my-4 space-y-4 text-xs sm:text-sm leading-relaxed text-zinc-300">
              
              {/* PRIVACY POLICY */}
              {activeModal === 'privacy' && (
                <>
                  <p className="italic text-zinc-400">
                    At Aaryan Media, accessible from aaryanmedia.com, protecting the privacy of our visitors and students is a core priority. This policy explains what information we collect and how we use it.
                  </p>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Information We Collect</h4>
                    <p>
                      When you enroll in our video editing cohort or courses, we collect personal details such as your name, email address, phone number, and payment verification details necessary to provide access to course materials and community support.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">How We Use Your Information</h4>
                    <p>
                      We use the information collected to operate and maintain our courses, deliver updates, notify you of upcoming live Q&amp;A sessions, and provide ongoing student support.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Data Security &amp; Protection</h4>
                    <p>
                      Your information is encrypted and stored securely. We do not sell, trade, or rent students' personal identification information to third parties.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Third-Party Payment Processors</h4>
                    <p>
                      Payments are processed securely via trusted, PCI-compliant payment gateways (such as Razorpay). Aaryan Media does not store sensitive card information on our servers.
                    </p>
                  </div>
                </>
              )}

              {/* TERMS & CONDITIONS */}
              {activeModal === 'terms' && (
                <>
                  <p className="italic text-zinc-400">
                    Welcome to Aaryan Media! These terms outline the rules governing use of our website and educational services.
                  </p>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">1. Educational Content Access</h4>
                    <p>
                      By enrolling in our program, you are granted a non-exclusive, non-transferable license to access course videos, assets, templates, and live mentorship sessions for personal learning only.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">2. Intellectual Property</h4>
                    <p>
                      All course material, video tutorials, presets, and project files provided during the program are the intellectual property of Aaryan Media. Redistribution or resale is strictly prohibited.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">3. Account &amp; Electronic Access</h4>
                    <p>
                      Access is granted electronically to your registered email upon payment confirmation. Accounts are non-shareable.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">4. Code of Conduct</h4>
                    <p>
                      Students agree to maintain respect and professional courtesy within community Discord groups and live classes.
                    </p>
                  </div>
                </>
              )}

              {/* REFUND & CANCELLATION POLICY */}
              {activeModal === 'refund' && (
                <>
                  <p className="italic text-zinc-400">
                    At Aaryan Media, we strive to deliver world-class digital video editing education and cohort programs.
                  </p>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Digital Product Policy</h4>
                    <p>
                      All our offerings are digital educational programs. Access to the online course portal, downloadable project files, and live session links is granted upon payment.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Refund Eligibility Window</h4>
                    <p>
                      Students may request a refund within <strong>7 days</strong> of purchase, provided they have accessed less than 2 modules and have not downloaded full course asset packs. For live cohort programs, refund requests must be submitted prior to the 2nd live module.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">How to Request a Refund</h4>
                    <p>
                      To initiate a refund, please send an email to <span className="text-[#D9FF00]">contact@aaryanmedia.com</span> with your registered email address, transaction receipt, and reason for cancellation.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Processing Time</h4>
                    <p>
                      Approved refunds are processed within <strong>5–7 business days</strong> and credited back to the original payment method used during checkout.
                    </p>
                  </div>
                </>
              )}

              {/* DIGITAL DELIVERY & SHIPPING POLICY */}
              {activeModal === 'delivery' && (
                <>
                  <p className="italic text-zinc-400">
                    Aaryan Media exclusively sells digital educational courses and online training programs.
                  </p>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">No Physical Shipping Required</h4>
                    <p>
                      Because our products consist entirely of digital video tutorials, online cohort access, and downloadable editing presets, <strong>no physical items or packages are shipped to a postal address</strong>.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Electronic Access &amp; Delivery Method</h4>
                    <p>
                      Upon successful payment completion via Razorpay, course access is provisioned electronically:
                    </p>
                    <ul className="list-disc pl-5 mt-1 space-y-1 text-zinc-300">
                      <li><strong>Instant Automated Email:</strong> A confirmation email with portal login credentials and access links is sent immediately (within 5–15 minutes) to your registered email address.</li>
                      <li><strong>Student Dashboard Access:</strong> You can log in directly to your account at <span className="text-[#D9FF00]">aaryanmedia.com</span> to access course modules.</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Delivery Charges</h4>
                    <p>
                      <strong>₹0 (Free Electronic Delivery Worldwide)</strong>. No shipping or handling fees are charged.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm sm:text-base mb-1">Support for Non-Receipt of Credentials</h4>
                    <p>
                      If you do not receive your access email within 15 minutes of payment, please check your Spam/Promotions folder. If missing, email <span className="text-[#D9FF00]">contact@aaryanmedia.com</span> for immediate 24-hour account provisioning support.
                    </p>
                  </div>
                </>
              )}

              {/* CONTACT US */}
              {activeModal === 'contact' && (
                <>
                  <p className="italic text-zinc-400">
                    Have questions about our courses, enrollments, or need customer support? Get in touch with us!
                  </p>
                  <div className="space-y-3 pt-1">
                    <div className="p-3 rounded-xl bg-[#070707] border border-white/10 flex items-start gap-3">
                      <Mail className="w-5 h-5 text-[#D9FF00] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white text-xs">Customer Support Email</p>
                        <a href="mailto:contact@aaryanmedia.com" className="text-[#D9FF00] font-medium hover:underline">
                          contact@aaryanmedia.com
                        </a>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#070707] border border-white/10 flex items-start gap-3">
                      <Clock className="w-5 h-5 text-[#D9FF00] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white text-xs">Support Hours &amp; Response Time</p>
                        <p className="text-zinc-300 text-xs">Monday – Saturday: 10:00 AM – 7:00 PM IST</p>
                        <p className="text-zinc-400 text-[11px]">Expected response within 24–48 business hours</p>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-[#070707] border border-white/10 flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#D9FF00] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-bold text-white text-xs">Registered Business Details</p>
                        <p className="text-zinc-300 text-xs">Brand Name: Aaryan Media</p>
                        <p className="text-zinc-400 text-[11px] font-mono mt-1">
                          [Address Placeholder - Fill in your registered business address]
                        </p>
                        <p className="text-zinc-400 text-[11px] font-mono">
                          Phone: [Phone Placeholder - Fill in your contact number]
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Modal Footer with CLOSE pill button */}
            <div className="pt-3 border-t border-white/10 flex justify-end shrink-0">
              <button
                onClick={() => setActiveModal(null)}
                className="accent-btn px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md shadow-[#D9FF00]/20 hover:scale-[1.02] transition-transform"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};


