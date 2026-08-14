import React, { useState, useEffect } from 'react';
import { PRICING_PLANS } from '../data/landingData';
import { ArrowRight, Sparkles, ShieldCheck, Clock, Globe, Award, Mail } from 'lucide-react';
import { scrollToCourses } from '../utils/scroll';

interface PricingSectionProps {
  onOpenEnrollment: (planId?: string) => void;
}

const MOBILE_PLAN_DETAILS: Record<string, {
  features: string[];
  extraText: string;
  bestForPill: string;
  ctaText: string;
}> = {
  ai_mastery: {
    features: [
      'ChatGPT',
      'Claude',
      'Gemini',
      'ElevenLabs',
      'Veo AI',
    ],
    extraText: '+ More inside course',
    bestForPill: 'Content Creators • Students',
    ctaText: 'START LEARNING',
  },
  video_editing: {
    features: [
      'Premiere Pro',
      'Cinematic Editing',
      'Colour Grading',
      'Sound Design',
      'Reels & YouTube',
    ],
    extraText: '+ More inside course',
    bestForPill: 'Beginners • Editors',
    ctaText: 'START LEARNING',
  },
  bundle: {
    features: [
      'Premiere Pro Complete Course',
      'AI Video Generation',
      'Freelancing Blueprint',
      'Lifetime Community',
      'Future Updates',
    ],
    extraText: '+ Bonus Resources',
    bestForPill: 'Complete Creator',
    ctaText: 'START LEARNING',
  },
};

const DESKTOP_PLAN_DETAILS: Record<string, {
  features: string[];
  moreText?: string;
  exclusiveBonuses?: string[];
  moreBonusesText?: string;
}> = {
  ai_mastery: {
    features: [
      'ChatGPT Mastery',
      'Claude Prompting',
      'Google Gemini',
      'ElevenLabs AI Voice',
      'Veo Lite, Quality & Omni',
      'AI Avatar Creation',
    ],
    moreText: '+ More inside the course',
  },
  video_editing: {
    features: [
      'Premiere Pro Complete Course',
      'Cinematic Editing',
      'Colour Correction & Grading',
      'Sound Design',
      'Reels & Shorts Editing',
      'AI-powered Editing Workflow',
    ],
    moreText: '+ More inside the course',
  },
  bundle: {
    features: [
      'Everything in Premiere Pro Complete Course',
      'Everything in AI Video Generation',
    ],
    exclusiveBonuses: [
      'Freelancing Blueprint',
      'Client Acquisition System',
      'Lifetime Community',
      'Future Updates',
    ],
    moreBonusesText: '+ Exclusive Bonus Resources',
  },
};

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenEnrollment }) => {
  const [isHighlighted, setIsHighlighted] = useState(false);

  useEffect(() => {
    const handleHighlight = () => {
      setIsHighlighted(true);
      const timer = setTimeout(() => {
        setIsHighlighted(false);
      }, 1800);
      return () => clearTimeout(timer);
    };

    window.addEventListener('highlight-courses', handleHighlight);
    return () => {
      window.removeEventListener('highlight-courses', handleHighlight);
    };
  }, []);

  const handlePlanCta = (planId: string) => {
    if (planId === 'ai_mastery') {
      window.open('https://course.aaryanmedia.com/courses/ai-video-generation-masterclass', '_blank', 'noopener,noreferrer');
    } else if (planId === 'video_editing') {
      window.open('https://course.aaryanmedia.com/courses/premiere-pro-complete', '_blank', 'noopener,noreferrer');
    } else if (planId === 'bundle') {
      window.open('https://course.aaryanmedia.com/courses/complete-creator-bundle', '_blank', 'noopener,noreferrer');
    } else {
      window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer');
    }
  };

  // Enforce order: 1. Premiere Pro Complete Course, 2. AI Video Generation, 3. Creator Pro Bundle
  const orderedPlans = [...PRICING_PLANS].sort((a, b) => {
    const orderMap: Record<string, number> = { video_editing: 1, ai_mastery: 2, bundle: 3 };
    return (orderMap[a.id] || 99) - (orderMap[b.id] || 99);
  });

  return (
    <section
      id="courses"
      className={`pt-6 sm:pt-8 lg:pt-10 pb-6 sm:pb-8 lg:pb-10 bg-[#070707] relative overflow-hidden transition-all duration-700 ${
        isHighlighted
          ? 'shadow-[0_0_90px_rgba(217,255,0,0.25)] ring-1 ring-[#D9FF00]/40'
          : ''
      }`}
    >
      {/* Subtle Radial Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] radial-subtle pointer-events-none opacity-60"></div>

      {/* Brief Neon Glow Overlay on Section Highlight */}
      <div
        className={`absolute inset-0 bg-[#D9FF00]/[0.03] pointer-events-none transition-opacity duration-700 z-0 ${
          isHighlighted ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-5 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-2 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF00]"></span>
            <span className="text-[10px] sm:text-xs font-semibold text-zinc-300">Course Tiers</span>
          </div>
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-extrabold text-white font-heading tracking-tight">
            Choose the Right Learning Path
          </h2>
          <p className="text-[#B8BBC5] text-xs sm:text-sm mt-1 sm:mt-1.5 max-w-2xl mx-auto leading-relaxed">
            Start with AI, master professional video editing, or get both together at the best value with the Creator Pro Bundle.
          </p>
        </div>

        {/* MOBILE SINGLE-COLUMN VERTICAL STACK (< lg) */}
        <div className="lg:hidden flex flex-col space-y-2.5 max-w-sm mx-auto px-1 text-left">
          {orderedPlans.map((plan) => {
            const price = plan.priceINR;
            const origPrice = plan.originalPriceINR;
            const mobileDetail = MOBILE_PLAN_DETAILS[plan.id] || {
              features: plan.includes.slice(0, 4),
              extraText: '+ More inside course',
              bestForPill: plan.bestFor,
              ctaText: plan.ctaText,
            };

            const isBundle = plan.id === 'bundle' || plan.popular;

            return (
              <div
                key={`mobile-${plan.id}`}
                className={`relative w-full rounded-[14px] p-2.5 sm:p-3 flex flex-col justify-between glass-card transition-all duration-300 ${
                  isBundle
                    ? 'saber-glow-card bg-[#121212]/95'
                    : 'border border-white/[0.08] bg-[#121212]/80'
                }`}
              >
                {/* Recommended Top Center Badge for Bundle */}
                {isBundle && (
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-[#D9FF00] text-[#070707] font-extrabold text-[8.5px] uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 whitespace-nowrap z-10">
                    <span>{plan.popularBadge || '🔥 Best Value'}</span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="mb-1">
                    <h3 className="text-[15px] font-extrabold text-white font-heading leading-tight flex items-center gap-1">
                      <span>{plan.name}</span>
                    </h3>
                    <p className="text-[10px] text-[#B8BBC5] mt-0.5 leading-snug font-normal">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price Tag */}
                  <div className="mb-1.5 pb-1.5 border-b border-white/[0.08]">
                    <div className="flex items-baseline gap-1">
                      <span className="text-[22px] font-extrabold text-white font-heading tracking-tight leading-none">
                        {price}
                      </span>
                      <span className="text-[8.5px] text-[#7A7A7A] font-semibold">
                        {plan.gstNote}
                      </span>
                    </div>
                    {origPrice && (
                      <p className="text-[9.5px] text-[#7A7A7A] line-through mt-0.5">
                        Original: {origPrice}
                      </p>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-0.5 mb-1.5">
                    <p className="text-[8.5px] font-bold text-[#7A7A7A] uppercase tracking-wider">
                      Includes:
                    </p>
                    {mobileDetail.features.map((feat, idx) => (
                      <div key={idx} className="flex items-center gap-1">
                        <span className="text-[#D9FF00] text-[9px] font-bold shrink-0">✔</span>
                        <span className="text-[10.5px] text-zinc-200 font-medium leading-tight">
                          {feat}
                        </span>
                      </div>
                    ))}
                    <p className="text-[10px] font-semibold text-[#D9FF00] pt-0.5">
                      {mobileDetail.extraText}
                    </p>
                  </div>

                  {/* Best For Single Compact Pill */}
                  <div className="pt-1 border-t border-white/[0.08] mb-2">
                    <div className="inline-flex items-center gap-1 text-[8.5px] font-semibold text-zinc-300 bg-white/[0.04] px-1.5 py-0.5 rounded-full border border-white/[0.08]">
                      <span className="text-[#7A7A7A] font-bold uppercase text-[7.5px]">Best For:</span>
                      <span className="text-white font-medium">{mobileDetail.bestForPill}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button
                    onClick={() => handlePlanCta(plan.id)}
                    className="w-full h-[32px] rounded-full text-[10.5px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all bg-[#D9FF00] text-black hover:bg-[#e6ff33] shadow-md shadow-[#D9FF00]/20 hover:scale-[1.01]"
                  >
                    <span>{mobileDetail.ctaText}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* DESKTOP / TABLET GRID LAYOUT (>= lg) - OPTIMIZED COMPACT HEIGHT */}
        <div className="hidden lg:grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch max-w-6xl mx-auto text-left">
          {orderedPlans.map((plan) => {
            const price = plan.priceINR;
            const origPrice = plan.originalPriceINR;
            const deskDetail = DESKTOP_PLAN_DETAILS[plan.id];

            const featuresList = deskDetail ? deskDetail.features : plan.includes;
            const bonusesList = deskDetail?.exclusiveBonuses || plan.exclusiveBonuses;

            const isBundle = plan.id === 'bundle' || plan.popular;

            return (
              <div
                key={`desktop-${plan.id}`}
                className={`relative w-full rounded-[16px] p-3.5 lg:p-4 flex flex-col justify-between transition-all duration-300 glass-card ${
                  isBundle
                    ? 'saber-glow-card bg-[#121212]/90 scale-[1.01]'
                    : 'border border-white/[0.08] bg-[#121212]/75'
                }`}
              >
                {/* Recommended Badge */}
                {isBundle && (
                  <div className="absolute -top-2.5 left-4 bg-[#D9FF00] text-[#070707] font-extrabold text-[8.5px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1 z-10">
                    <span>{plan.popularBadge || '🔥 Best Value'}</span>
                  </div>
                )}

                <div className="flex flex-col flex-1 justify-between">
                  <div>
                    {/* Plan Name & Tagline */}
                    <div className="mb-1.5">
                      <h3 className="text-[15px] font-extrabold text-white font-heading flex items-center gap-1.5">
                        <span>{plan.name}</span>
                      </h3>
                      <p className="text-[10.5px] text-[#B8BBC5] mt-0.5 leading-snug font-normal">
                        {plan.tagline}
                      </p>
                    </div>

                    {/* Price Tag */}
                    <div className="mb-1.5 pb-1.5 border-b border-white/[0.08]">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl sm:text-2xl font-extrabold text-white font-heading tracking-tight">
                          {price}
                        </span>
                        <span className="text-[8.5px] text-[#7A7A7A] font-semibold">
                          {plan.gstNote}
                        </span>
                      </div>
                      {origPrice && (
                        <p className="text-[9.5px] text-[#7A7A7A] line-through mt-0.5">
                          Original: {origPrice}
                        </p>
                      )}
                    </div>

                    {/* Includes List */}
                    <div className="space-y-0.5 mb-1.5">
                      <p className="text-[8.5px] font-bold text-[#7A7A7A] uppercase tracking-wider mb-0.5">
                        Includes:
                      </p>
                      {featuresList.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-1">
                          <span className="text-[#D9FF00] text-[9px] font-bold shrink-0">✔</span>
                          <span className="text-[10.5px] text-zinc-200 font-medium leading-tight">
                            {feat}
                          </span>
                        </div>
                      ))}
                      {deskDetail?.moreText && (
                        <p className="text-[9.5px] font-semibold text-[#D9FF00] pt-0.5 pl-2.5">
                          {deskDetail.moreText}
                        </p>
                      )}
                    </div>

                    {/* Exclusive Bonuses (For Bundle) */}
                    {bonusesList && bonusesList.length > 0 && (
                      <div className="mt-1.5 pt-1.5 border-t border-white/[0.08] space-y-0.5 mb-1.5">
                        <p className="text-[8.5px] font-bold text-[#D9FF00] uppercase tracking-wider flex items-center gap-1 mb-0.5">
                          <Sparkles className="w-2.5 h-2.5 text-[#D9FF00]" />
                          Exclusive Bonuses:
                        </p>
                        {bonusesList.map((bonus, idx) => (
                          <div key={idx} className="flex items-center gap-1">
                            <span className="text-[#D9FF00] text-[9px] font-bold shrink-0">✔</span>
                            <span className="text-[10.5px] text-white font-semibold leading-tight">
                              {bonus}
                            </span>
                          </div>
                        ))}
                        {deskDetail?.moreBonusesText && (
                          <p className="text-[9.5px] font-semibold text-[#D9FF00] pt-0.5 pl-2.5">
                            {deskDetail.moreBonusesText}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Best For Section */}
                  <div className="mt-1 pt-1 border-t border-white/[0.08] mb-2">
                    <p className="text-[8.5px] font-bold text-[#7A7A7A] uppercase tracking-wider mb-0.5">
                      Best For:
                    </p>
                    <p className="text-[10px] font-medium text-zinc-300 bg-white/[0.03] p-1 rounded-lg border border-white/[0.08] leading-snug">
                      {plan.bestFor}
                    </p>
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => handlePlanCta(plan.id)}
                  className="w-full h-[36px] rounded-full text-[10.5px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer transition-all bg-[#D9FF00] text-black hover:bg-[#e6ff33] shadow-md shadow-[#D9FF00]/20 hover:scale-[1.01]"
                >
                  <span>{plan.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>

        {/* Digital Product Delivery & Gateway Compliance Bar */}
        <div className="mt-8 sm:mt-12 max-w-5xl mx-auto p-4 sm:p-5 rounded-[20px] bg-white/[0.02] border border-white/[0.08] text-left text-xs space-y-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2 text-white font-bold text-xs sm:text-sm">
              <ShieldCheck className="w-4 h-4 text-[#D9FF00]" />
              <span>Digital Educational Product Information</span>
            </div>
            <span className="text-[11px] text-[#D9FF00] font-semibold bg-[#D9FF00]/10 px-2.5 py-0.5 rounded-full border border-[#D9FF00]/20">
              Instant Portal Access • No Physical Shipping
            </span>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[11px] text-zinc-300">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#D9FF00] shrink-0" />
              <span><strong>Access:</strong> Lifetime Access</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#D9FF00] shrink-0" />
              <span><strong>Language:</strong> Telugu &amp; English</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-3.5 h-3.5 text-[#D9FF00] shrink-0" />
              <span><strong>Certificate:</strong> Included</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-[#D9FF00] shrink-0" />
              <span><strong>Support:</strong> contact@aaryanmedia.com</span>
            </div>
          </div>

          <p className="text-[10px] text-zinc-400 leading-normal pt-1">
            <strong>Delivery &amp; Policy Notice:</strong> All purchases grant immediate digital access to online video modules, project assets, and cohort materials via automated email. Covered by our 7-day refund policy.
          </p>
        </div>

      </div>
    </section>
  );
};
