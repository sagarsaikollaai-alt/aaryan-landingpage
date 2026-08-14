import React from 'react';
import { STUDENT_TESTIMONIALS } from '../data/landingData';
import { StudentTestimonial } from '../types';

export const SuccessStoriesSection: React.FC = () => {
  const row1 = STUDENT_TESTIMONIALS.slice(0, 10);
  const row2 = STUDENT_TESTIMONIALS.slice(10, 20);

  // Repeat items 4x for seamless infinite marquee loop across all screen sizes
  const row1Repeated = [...row1, ...row1, ...row1, ...row1];
  const row2Repeated = [...row2, ...row2, ...row2, ...row2];

  return (
    <section id="reviews" className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#070707] relative overflow-hidden">
      {/* Inline styles for keyframe marquee animations */}
      <style>{`
        @keyframes marqueeScrollRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        @keyframes marqueeScrollLeft {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-marquee-right {
          animation: marqueeScrollRight 60s linear infinite;
        }
        .animate-marquee-left {
          animation: marqueeScrollLeft 60s linear infinite;
        }
        .animate-marquee-right:hover,
        .animate-marquee-left:hover,
        .animate-marquee-right:active,
        .animate-marquee-left:active {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-[#D9FF00]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Section Header */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center mb-5 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-2 sm:mb-4 backdrop-blur-md">
          <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#D9FF00] animate-pulse"></span>
          <span className="text-[10px] sm:text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Cohort Graduates
          </span>
        </div>

        <h2 className="text-xl sm:text-4xl md:text-5xl font-extrabold text-white font-heading tracking-tight leading-tight">
          More Success Stories
        </h2>

        <p className="text-[#B8BBC5] text-xs sm:text-base mt-1.5 sm:mt-3 max-w-xl mx-auto leading-relaxed">
          Hear directly from students who started their creator journey with Aaryan Media.
        </p>
      </div>

      {/* MARQUEE CONTAINER WITH SIDE FADE GRADIENTS */}
      <div className="relative w-full overflow-hidden space-y-3 sm:space-y-6">
        {/* Left & Right Soft Edge Fades for Seamless Apple-Style Integration */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-24 bg-gradient-to-r from-[#070707] via-[#070707]/80 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-24 bg-gradient-to-l from-[#070707] via-[#070707]/80 to-transparent z-20" />

        {/* ━━━━━━━━━━━━━━━━━━━━━━
            ROW 1: Scroll Right → Left
            ━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="flex w-full overflow-x-auto scrollbar-none py-0.5 sm:py-1.5">
          <div className="flex gap-3 sm:gap-5 animate-marquee-left will-change-transform shrink-0">
            {row1Repeated.map((item, idx) => (
              <TestimonialCard key={`row1-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━
            ROW 2: Scroll Left → Right
            ━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="flex w-full overflow-x-auto scrollbar-none py-0.5 sm:py-1.5">
          <div className="flex gap-3 sm:gap-5 animate-marquee-right will-change-transform shrink-0">
            {row2Repeated.map((item, idx) => (
              <TestimonialCard key={`row2-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Compact Glassmorphism Testimonial Card Component (Minimal SaaS Style - Name + Review)
const TestimonialCard: React.FC<{ item: StudentTestimonial }> = ({ item }) => {
  return (
    <div className="w-[180px] sm:w-[220px] md:w-[240px] h-[68px] sm:h-[78px] md:h-[82px] p-2.5 sm:p-3 rounded-[14px] bg-[#121212]/90 border border-white/[0.08] hover:border-[#D9FF00]/50 transition-all duration-300 sm:hover:-translate-y-0.5 flex flex-col justify-center shrink-0 backdrop-blur-md group hover:shadow-[0_0_18px_rgba(217,255,0,0.16)] cursor-pointer select-none">
      {/* Student Name */}
      <h4 className="text-[12px] sm:text-[13px] font-semibold text-white font-heading truncate group-hover:text-[#D9FF00] transition-colors leading-tight mb-0.5">
        {item.name}
      </h4>

      {/* 1-2 Line Review */}
      <p className="text-[10px] sm:text-[11px] text-zinc-300 leading-snug font-normal line-clamp-2">
        "{item.story}"
      </p>
    </div>
  );
};

