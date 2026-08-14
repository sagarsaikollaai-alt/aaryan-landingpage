import React from 'react';
import { Sparkles, Target, Zap, Users, ArrowRight, Video, ShieldCheck } from 'lucide-react';
import { scrollToCourses } from '../utils/scroll';

interface WhyCohortSectionProps {
  onOpenEnrollment: () => void;
}

export const WhyCohortSection: React.FC<WhyCohortSectionProps> = ({ onOpenEnrollment }) => {
  const featureCards = [
    {
      icon: Video,
      title: '12 Weeks Live & Recorded',
      description: 'Structured 12-week intensive roadmap with live breakdown masterclasses, weekly Q&A calls, and lifetime recorded replay access.',
      tag: '12 Weeks Program'
    },
    {
      icon: Zap,
      title: 'Practice-Ready Content & Assets',
      description: 'Get immediate access to practice-ready raw footage, project timelines, SFX libraries, sound effects, and After Effects presets to build real projects.',
      tag: 'Practice Ready'
    },
    {
      icon: Target,
      title: 'Verified Client Lead Board',
      description: 'Gain direct access to our private job board with verified creators and agencies actively hiring editors at $500–$3,000/month.',
      tag: 'Direct Placement'
    },
    {
      icon: Users,
      title: '12,000+ Creator Ecosystem',
      description: 'Connect, collaborate, and network with ambitious editors, agency owners, and top YouTubers inside our private Discord community.',
      tag: 'Lifetime Access'
    }
  ];

  return (
    <section id="why-us" className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#07070A] relative overflow-hidden">
      
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] radial-subtle pointer-events-none opacity-40"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF00]"></span>
            <span className="text-[11px] sm:text-xs font-medium text-zinc-300">The Unfair Advantage</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight">
            Why Choose This Cohort?
          </h2>
          <p className="text-zinc-400 text-xs sm:text-base mt-2 sm:mt-3">
            We don't just teach software buttons. We teach retention editing, sound design, and client acquisition.
          </p>
        </div>

        {/* Four Premium Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8 text-left mb-8 sm:mb-16">
          {featureCards.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="glass-card p-5 sm:p-10 rounded-[20px] sm:rounded-[24px] border border-white/[0.08] hover:border-[#D9FF00]/30 transition-all flex flex-col justify-between space-y-4 sm:space-y-6"
              >
                <div>
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-[#D9FF00]/10 text-[#D9FF00] flex items-center justify-center">
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[9px] sm:text-[10px] font-bold text-[#D9FF00] uppercase tracking-wider">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-white font-heading mb-2 sm:mb-3">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-3 sm:pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs text-zinc-300 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D9FF00]" />
                  <span className="text-[11px] sm:text-xs">Guaranteed Cohort Standard</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
            className="accent-btn w-full sm:w-auto h-[52px] sm:h-auto sm:px-8 sm:py-3.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};

