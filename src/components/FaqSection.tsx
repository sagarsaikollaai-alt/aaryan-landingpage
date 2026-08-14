import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/landingData';
import { Plus, Minus } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);
  const [showAllMobile, setShowAllMobile] = useState(false);

  const toggleAccordion = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <section id="faq" className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#070707] relative overflow-hidden">
      
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] radial-subtle pointer-events-none opacity-30"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <div className="mb-6 sm:mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF00]"></span>
            <span className="text-[11px] sm:text-xs font-medium text-zinc-300">Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-[#B8BBC5] text-xs sm:text-base mt-2 sm:mt-3">
            Everything you need to know about joining Aaryan Media Video Editing Mastery.
          </p>
        </div>

        {/* 2 Questions Side-by-Side Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3 text-left items-start">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);
            const isHiddenOnMobile = idx >= 4 && !showAllMobile;

            return (
              <div
                key={idx}
                className={`glass-card rounded-[12px] sm:rounded-[14px] border border-white/[0.08] overflow-hidden transition-all duration-200 flex flex-col justify-between ${
                  isHiddenOnMobile ? 'hidden md:flex' : 'flex'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-3 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-2 text-left cursor-pointer focus:outline-none"
                >
                  <span className="text-xs sm:text-sm font-bold text-white font-heading tracking-tight leading-snug">
                    {faq.question}
                  </span>
                  <div className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#D9FF00] text-black' : 'bg-white/[0.06] text-zinc-400'
                  }`}>
                    {isOpen ? <Minus className="w-3 h-3 stroke-[2.5]" /> : <Plus className="w-3 h-3 stroke-[2.5]" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-3 pb-3 sm:px-4 sm:pb-3.5 text-[11px] sm:text-xs text-zinc-300 leading-relaxed border-t border-white/[0.06] pt-2">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile View More FAQs Toggle Button */}
        {!showAllMobile && (
          <div className="mt-4 md:hidden text-center">
            <button
              onClick={() => setShowAllMobile(true)}
              className="text-xs font-semibold text-[#D9FF00] bg-white/[0.04] border border-white/10 px-4 py-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
            >
              View More FAQs ({FAQ_ITEMS.length - 4} more)
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

