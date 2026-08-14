import React from 'react';
import { ArrowRight, Trophy, Users, Video, DollarSign } from 'lucide-react';
import { scrollToCourses } from '../utils/scroll';

interface AchievementSectionProps {
  onOpenEnrollment: () => void;
}

export const AchievementSection: React.FC<AchievementSectionProps> = ({ onOpenEnrollment }) => {
  const stats = [
    { label: 'Total Video Views Generated', value: '50M+', icon: Video },
    { label: 'Active Cohort Graduates', value: '12,000+', icon: Users },
    { label: 'Highest Monthly Retainer', value: '$3,500', icon: DollarSign },
    { label: 'Placement Success Rate', value: '98%', icon: Trophy },
  ];

  return (
    <section id="why-us" className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#07070A] relative overflow-hidden">
      
      {/* Subtle Radial Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] radial-subtle pointer-events-none opacity-50"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Founder Bio & Single Clean Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-6 sm:mb-8 lg:mb-10">
          
          {/* Single Clean Founder Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[280px] sm:max-w-sm aspect-[4/5] rounded-[20px] sm:rounded-[24px] overflow-hidden glass-card border border-white/[0.08]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                alt="Aaryan - Founder & Head Mentor"
                className="w-full h-full object-cover filter brightness-105 contrast-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 text-left">
                <p className="text-base sm:text-lg font-bold text-white font-heading">Aaryan</p>
                <p className="text-[11px] sm:text-xs text-[#D9FF00] font-medium mt-0.5">Founder & Head Mentor</p>
              </div>
            </div>
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-[#D9FF00]">
              <span>Meet Your Mentor</span>
            </div>

            <h2 className="text-2xl sm:text-5xl font-extrabold text-white font-heading tracking-tight leading-tight">
              6 Years of Experience <br className="hidden sm:inline" />
              <span className="text-[#D9FF00]">Compressed into 3 Months.</span>
            </h2>

            <p className="text-xs sm:text-base text-zinc-300 leading-relaxed font-normal">
              With years of proven success in content creation, freelancing, and building a thriving video marketing agency, Aaryan reveals the exact frameworks that help editors scale to ₹50,000+/month freelancing.
            </p>

            <div className="pt-2">
              <button
                onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
                className="accent-btn w-full sm:w-auto h-[52px] sm:h-auto sm:px-7 sm:py-3 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>JOIN NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* 2x2 Stat Grid on Mobile, 4-Col on Desktop */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="glass-card p-4 sm:p-6 rounded-[16px] sm:rounded-[24px] border border-white/[0.08] flex flex-col justify-between hover:border-[#D9FF00]/30 transition-all text-left"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-[#D9FF00]/10 text-[#D9FF00] flex items-center justify-center mb-3 sm:mb-4">
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-heading tracking-tight">
                    {st.value}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-400 mt-1 font-medium leading-tight sm:leading-normal">
                    {st.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

