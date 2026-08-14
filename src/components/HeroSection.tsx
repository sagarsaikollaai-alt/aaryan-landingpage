import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CustomVideoPlayer } from './CustomVideoPlayer';
import { scrollToCourses } from '../utils/scroll';

interface HeroSectionProps {
  onOpenEnrollment: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnrollment }) => {
  return (
    <section className="relative pt-[80px] pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 overflow-hidden flex flex-col justify-center bg-[#070707] w-full">
      
      {/* Ambient Radial Background (Glow reduced 40% on mobile to prevent overflow) */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[750px] sm:h-[550px] radial-subtle pointer-events-none opacity-40 sm:opacity-80 max-w-full overflow-hidden"></div>

      <div className="w-full max-w-6xl mx-auto px-[20px] sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Hero Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#D9FF00] animate-pulse"></span>
          <span className="text-[11px] sm:text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            #1 Video Editing Cohort
          </span>
        </div>

        {/* Hero Heading */}
        <h1 className="text-[20px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white w-full max-w-full sm:max-w-3xl mx-auto font-heading leading-[1.2] sm:leading-[1.12] mb-3 sm:mb-4 text-center">
          Master Video Editing with AI & <br />
          <span className="text-[#D9FF00]">Build Your Career</span>
        </h1>

        {/* CTA Button */}
        <div className="w-full sm:w-auto max-w-full flex items-center justify-center mb-5 sm:mb-6">
          <button
            onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
            className="w-auto accent-btn px-4 sm:px-6 h-[32px] sm:h-[42px] rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-[#D9FF00]/20"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>
        </div>

        {/* Watch Before You Join Subtitle (Moved below CTA) */}
        <div className="mb-3.5 sm:mb-4 text-center">
          <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-heading">
            Watch Before You Join
          </h2>
        </div>

        {/* Custom Branded Hero Video Player (100% width, 16:9 ratio, rounded-20px) */}
        <div className="relative w-full max-w-full sm:max-w-4xl mx-auto">
          <div className="glass-card p-[6px] sm:p-3 rounded-[20px] sm:rounded-[32px] border border-white/[0.08] shadow-2xl relative overflow-hidden group w-full">
            <CustomVideoPlayer
              videoId="https://www.youtube.com/watch?v=owGqObawce8"
              durationText="COURSE PREVIEW"
              onOpenEnrollment={onOpenEnrollment}
            />
          </div>
        </div>

      </div>

    </section>
  );
};


