import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { scrollToCourses } from '../utils/scroll';

interface FinalCtaSectionProps {
  onOpenEnrollment: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="relative pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#070707] overflow-hidden">
      
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] radial-subtle pointer-events-none opacity-50"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3 sm:mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF00]"></span>
          <span className="text-[10px] sm:text-xs font-semibold text-zinc-300 uppercase tracking-wider">LIMITED COHORT SEATS</span>
        </div>

        {/* Heading */}
        <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight font-heading leading-tight mb-3 sm:mb-4 max-w-3xl mx-auto">
          Learn the Future Skill That Pays More Than Your Bills.
        </h2>

        {/* Subheading */}
        <p className="text-xs sm:text-base text-[#B8BBC5] max-w-2xl mx-auto mb-5 sm:mb-7 leading-relaxed font-normal">
          Master video editing, AI workflows, freelancing, and client acquisition to build a career that's in demand for years to come.
        </p>

        {/* Single Large CTA */}
        <div className="flex justify-center mb-5 sm:mb-7">
          <button
            onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
            className="accent-btn w-auto sm:w-auto h-[32px] sm:h-[42px] px-5 sm:px-8 py-1.5 sm:py-2.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-[#D9FF00]/10 hover:scale-[1.02] transition-all"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>

        {/* Trust Line - 2x2 Grid on Mobile */}
        <div className="grid grid-cols-2 gap-2 text-[11px] sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-8 sm:gap-y-3 sm:text-sm text-zinc-400 font-medium">
          <span className="flex items-center justify-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#D9FF00] stroke-[2.5]" />
            Lifetime Access
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#D9FF00] stroke-[2.5]" />
            Beginner Friendly
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#D9FF00] stroke-[2.5]" />
            Real Projects
          </span>
          <span className="flex items-center justify-center gap-1.5">
            <Check className="w-3.5 h-3.5 text-[#D9FF00] stroke-[2.5]" />
            Community Support
          </span>
        </div>

      </div>
    </section>
  );
};


