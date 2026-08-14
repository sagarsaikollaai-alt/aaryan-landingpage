import React from 'react';
import { PLACEMENTS_DATA } from '../data/landingData';
import { Briefcase, Building2 } from 'lucide-react';

export const HiringMarquee: React.FC = () => {
  // Duplicate for seamless infinite loop marquee
  const marqueeItems = [...PLACEMENTS_DATA, ...PLACEMENTS_DATA, ...PLACEMENTS_DATA];

  return (
    <section className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#070707] border-y border-white/[0.08] overflow-hidden relative">
      
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-subtle pointer-events-none opacity-30"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6 sm:mb-8 lg:mb-10 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF00]"></span>
          <span className="text-xs font-medium text-zinc-300">Verified Placements</span>
        </div>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
          Look Who Got Placed Through Aaryan Media
        </h2>
        <p className="text-zinc-400 text-sm sm:text-base mt-3 max-w-2xl mx-auto">
          Our students are working with creators, brands, agencies, and startups across India and worldwide.
        </p>
      </div>

      {/* Horizontal Marquee Track */}
      <div className="relative w-full overflow-hidden flex">
        {/* Left and Right Edge Blur Gradients */}
        <div className="absolute top-0 bottom-0 left-0 w-28 bg-gradient-to-r from-[#070707] via-[#070707]/90 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-28 bg-gradient-to-l from-[#070707] via-[#070707]/90 to-transparent z-10 pointer-events-none"></div>

        <div className="animate-marquee flex items-center gap-6 py-4">
          {marqueeItems.map((student, idx) => (
            <div
              key={idx}
              className="glass-card p-4 rounded-full border border-white/[0.08] flex items-center gap-4 text-left hover:border-[#D9FF00]/40 transition-all shrink-0 group bg-[#0C0C12]"
            >
              {/* Circular Student Photo */}
              <div className="relative shrink-0">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-[#D9FF00]/30 group-hover:border-[#D9FF00] transition-colors"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#12121A] border border-white/20 flex items-center justify-center text-[9px] text-[#D9FF00]">
                  ✓
                </div>
              </div>

              {/* Placement Details */}
              <div className="pr-4 min-w-[170px]">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-bold text-white font-heading truncate">
                    {student.name}
                  </h4>
                  <span className="text-[10px] font-bold text-[#D9FF00] bg-[#D9FF00]/10 px-2 py-0.5 rounded-full border border-[#D9FF00]/20 shrink-0">
                    {student.income}
                  </span>
                </div>

                <p className="text-[11px] font-semibold text-zinc-300 mt-0.5 flex items-center gap-1.5 truncate">
                  <Briefcase className="w-3 h-3 text-[#D9FF00] shrink-0" />
                  <span>{student.role} <span className="text-zinc-400">@</span> <strong className="text-white">{student.company}</strong></span>
                </p>

                <p className="text-[10px] text-zinc-500 mt-0.5 flex items-center gap-1 truncate">
                  <Building2 className="w-2.5 h-2.5 text-zinc-500 shrink-0" />
                  <span>{student.companyTag}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


