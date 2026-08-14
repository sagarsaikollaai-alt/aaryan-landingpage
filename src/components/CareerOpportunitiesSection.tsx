import React from 'react';
import {
  Youtube,
  Smartphone,
  Radio,
  Sparkles,
  ShoppingBag,
  Building2,
  Gamepad2,
  Heart,
  Globe,
  Crown,
} from 'lucide-react';

interface CareerCardData {
  id: string;
  title: string;
  description: string;
  earningBadge: string;
  industryTag: string;
  icon: React.ElementType;
  gradient: string;
  accentColor: string;
}

const CAREER_CARDS: CareerCardData[] = [
  {
    id: 'youtube',
    title: 'YouTube Video Editor',
    description: 'Edit long-form episodic videos, high-retention intros & storytelling for top creators.',
    earningBadge: '₹20k - ₹1.2L / mo',
    industryTag: 'Content Creation',
    icon: Youtube,
    gradient: 'from-red-500/20 to-amber-500/10',
    accentColor: '#FF4D4D',
  },
  {
    id: 'shortform',
    title: 'Short-form Editor',
    description: 'Craft viral Instagram Reels, YouTube Shorts & TikToks with kinetic typography.',
    earningBadge: '₹17.5k - ₹90k / mo',
    industryTag: 'Social Media',
    icon: Smartphone,
    gradient: 'from-purple-500/20 to-pink-500/10',
    accentColor: '#E056FD',
  },
  {
    id: 'podcast',
    title: 'Podcast Editor',
    description: 'Multi-cam switching, audio cleanup, dynamic sound effects & audiogram clips.',
    earningBadge: '₹22.5k - ₹1.1L / mo',
    industryTag: 'Media & Audio',
    icon: Radio,
    gradient: 'from-blue-500/20 to-cyan-500/10',
    accentColor: '#00D2FF',
  },
  {
    id: 'ai_creator',
    title: 'AI Content Creator',
    description: 'Combine AI voiceovers, Midjourney visuals, Veo AI & Runway for ultra-fast production.',
    earningBadge: '₹25k - ₹1.5L / mo',
    industryTag: 'Generative AI',
    icon: Sparkles,
    gradient: 'from-lime-500/20 to-emerald-500/10',
    accentColor: '#D9FF00',
  },
  {
    id: 'ecom',
    title: 'E-commerce Editor',
    description: 'High-converting UGC ads, product promo videos & TikTok shop creative ads.',
    earningBadge: '₹20k - ₹1.0L / mo',
    industryTag: 'D2C & Brands',
    icon: ShoppingBag,
    gradient: 'from-amber-500/20 to-orange-500/10',
    accentColor: '#FF9F43',
  },
  {
    id: 'corporate',
    title: 'Corporate Editor',
    description: 'Sleek brand stories, SaaS explainer videos, investor pitch decks & company promos.',
    earningBadge: '₹30k - ₹1.8L / mo',
    industryTag: 'B2B & Tech',
    icon: Building2,
    gradient: 'from-indigo-500/20 to-blue-500/10',
    accentColor: '#54a0ff',
  },
  {
    id: 'gaming',
    title: 'Gaming Editor',
    description: 'High-octane esports highlights, Twitch stream montages & fast-paced motion graphics.',
    earningBadge: '₹15k - ₹80k / mo',
    industryTag: 'Esports & Gaming',
    icon: Gamepad2,
    gradient: 'from-emerald-500/20 to-[#D9FF00]/10',
    accentColor: '#1dd1a1',
  },
  {
    id: 'wedding',
    title: 'Wedding Editor',
    description: 'Cinematic wedding films, color-graded teasers & emotional documentary edits.',
    earningBadge: '₹25k - ₹2.0L / mo',
    industryTag: 'Events & Luxury',
    icon: Heart,
    gradient: 'from-rose-500/20 to-pink-500/10',
    accentColor: '#ff6b6b',
  },
  {
    id: 'freelance',
    title: 'Freelance Video Editor',
    description: 'Build your independent client roster globally, setting your own rates & working remotely.',
    earningBadge: '₹25k - ₹2.5L / mo',
    industryTag: 'Global Remote',
    icon: Globe,
    gradient: 'from-cyan-500/20 to-[#D9FF00]/10',
    accentColor: '#48dbfb',
  },
  {
    id: 'personal_brand',
    title: 'Personal Brand Editor',
    description: 'Help founders, CEOs, and thought leaders build massive authority on LinkedIn & X.',
    earningBadge: '₹30k - ₹2.0L / mo',
    industryTag: 'Exec Branding',
    icon: Crown,
    gradient: 'from-yellow-500/20 to-amber-500/10',
    accentColor: '#feca57',
  },
];

export const CareerOpportunitiesSection: React.FC = () => {
  // Desktop & Tablet Row 1 (first 5 cards) and Row 2 (last 5 cards)
  const row1 = CAREER_CARDS.slice(0, 5);
  const row2 = CAREER_CARDS.slice(5, 10);

  // Repeat 4x for smooth infinite marquee loop
  const row1Repeated = [...row1, ...row1, ...row1, ...row1];
  const row2Repeated = [...row2, ...row2, ...row2, ...row2];

  // Mobile: All 10 cards repeated in a single horizontal marquee
  const mobileAllRepeated = [...CAREER_CARDS, ...CAREER_CARDS, ...CAREER_CARDS, ...CAREER_CARDS];

  return (
    <section id="careers" className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#070707] relative overflow-hidden">
      {/* Keyframe Marquee Animations */}
      <style>{`
        @keyframes careerMarqueeRight {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0%, 0, 0); }
        }
        @keyframes careerMarqueeLeft {
          0% { transform: translate3d(0%, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        .animate-career-right {
          animation: careerMarqueeRight 60s linear infinite;
        }
        .animate-career-left {
          animation: careerMarqueeLeft 60s linear infinite;
        }
        .animate-career-right:hover,
        .animate-career-left:hover,
        .animate-career-right:active,
        .animate-career-left:active {
          animation-play-state: paused;
        }
      `}</style>

      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[800px] h-[600px] sm:h-[800px] bg-[#D9FF00]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Badge, Title & Subtitle */}
        <div className="max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3 sm:mb-4 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#D9FF00] animate-pulse"></span>
            <span className="text-[11px] sm:text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
              Career Horizons
            </span>
          </div>

          <h2 className="text-2xl sm:text-5xl font-extrabold text-white font-heading tracking-tight leading-tight">
            Where Your Skills Can Take You
          </h2>

          <p className="text-[#B8BBC5] text-xs sm:text-base mt-2.5 sm:mt-3.5 max-w-2xl mx-auto leading-relaxed">
            Master Video Editing and AI once. Work with creators, brands, startups or build your own freelancing career.
          </p>
        </div>
      </div>

      {/* MARQUEE CAROUSEL CONTAINER WITH EDGE FADE MASKS */}
      <div className="relative w-full overflow-hidden">
        {/* Left & Right Soft Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-28 bg-gradient-to-r from-[#070707] via-[#070707]/80 to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-28 bg-gradient-to-l from-[#070707] via-[#070707]/80 to-transparent z-20" />

        {/* ━━━━━━━━━━━━━━━━━━━━━━
            DESKTOP & TABLET (>= md): 2 ROWS
            ━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="hidden md:flex flex-col space-y-5 sm:space-y-6">
          {/* ROW 1: Scroll Right → Left */}
          <div className="flex w-full overflow-x-auto scrollbar-none py-1.5">
            <div className="flex gap-4 sm:gap-5 animate-career-left will-change-transform shrink-0">
              {row1Repeated.map((card, idx) => (
                <CareerCard key={`r1-${card.id}-${idx}`} card={card} />
              ))}
            </div>
          </div>

          {/* ROW 2: Scroll Left → Right */}
          <div className="flex w-full overflow-x-auto scrollbar-none py-1.5">
            <div className="flex gap-4 sm:gap-5 animate-career-right will-change-transform shrink-0">
              {row2Repeated.map((card, idx) => (
                <CareerCard key={`r2-${card.id}-${idx}`} card={card} />
              ))}
            </div>
          </div>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━
            MOBILE (< md): 1 HORIZONTAL ROW
            ━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="md:hidden flex w-full overflow-x-auto scrollbar-none py-1">
          <div className="flex gap-3.5 animate-career-left will-change-transform shrink-0">
            {mobileAllRepeated.map((card, idx) => (
              <CareerCard key={`mob-${card.id}-${idx}`} card={card} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Career Card Component (Card design preserved exactly)
const CareerCard: React.FC<{ card: CareerCardData }> = ({ card }) => {
  const IconComponent = card.icon;

  return (
    <div
      className="group relative rounded-[18px] p-3 sm:p-4 bg-[#121212]/80 border border-white/[0.08] hover:border-[#D9FF00]/50 transition-all duration-300 flex flex-col justify-between overflow-hidden glass-card hover:shadow-[0_0_25px_rgba(217,255,0,0.18)] hover:-translate-y-1 cursor-pointer w-[210px] sm:w-[240px] md:w-[260px] h-[175px] sm:h-[190px] shrink-0 select-none text-left"
    >
      {/* Top Subtle Ambient Card Glow */}
      <div
        className={`absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br ${card.gradient} rounded-full blur-xl group-hover:scale-150 transition-all duration-500 pointer-events-none`}
      />

      <div>
        {/* Top Industry Tag & 3D Icon Box */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-zinc-400 bg-white/[0.05] border border-white/10 px-2 py-0.5 rounded-full">
            {card.industryTag}
          </span>

          <div
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center bg-white/[0.06] border border-white/10 text-white group-hover:bg-[#D9FF00] group-hover:text-black group-hover:border-[#D9FF00] transition-all duration-300 shadow-sm"
          >
            <IconComponent className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:scale-110" />
          </div>
        </div>

        {/* Career Title */}
        <h3 className="text-xs sm:text-sm font-extrabold text-white font-heading leading-snug mb-1 group-hover:text-[#D9FF00] transition-colors">
          {card.title}
        </h3>

        {/* One-line / Short Description */}
        <p className="text-[10px] sm:text-[11px] text-[#A1A1AA] leading-snug font-normal line-clamp-2">
          {card.description}
        </p>
      </div>

      {/* Earning Badge */}
      <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between mt-auto">
        <span className="text-[8px] sm:text-[9px] font-mono uppercase text-zinc-500 font-semibold">
          Avg. Earning
        </span>
        <span className="text-[10px] font-extrabold text-[#D9FF00] font-mono tracking-tight bg-[#D9FF00]/10 px-1.5 py-0.5 rounded border border-[#D9FF00]/20">
          {card.earningBadge}
        </span>
      </div>
    </div>
  );
};
