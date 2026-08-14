import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Check, ArrowRight, Video, TrendingUp, DollarSign, Bot, Sparkles } from 'lucide-react';
import { CURRICULUM_CARDS } from '../data/landingData';
import { scrollToCourses } from '../utils/scroll';

interface CurriculumSectionProps {
  onOpenEnrollment: () => void;
}

interface CardProps {
  card: typeof CURRICULUM_CARDS[0];
  index: number;
}

const CurriculumCardItem: React.FC<CardProps> = ({ card, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const icons = [Video, TrendingUp, DollarSign, Bot];
  const IconComponent = icons[index % icons.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setMousePos({ x, y });

    // Calculate tilt (max 5 deg)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -((y - centerY) / centerY) * 5;
    const rotateY = ((x - centerX) / centerX) * 5;

    setTilt({ rotateX, rotateY });
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 35, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: isHovered
          ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateY(-8px)`
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
        transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.4s ease-out',
      }}
      className={`group relative rounded-[20px] sm:rounded-[24px] p-4 sm:p-6 lg:p-6 flex flex-col justify-between text-left space-y-3 sm:space-y-5 overflow-hidden bg-[#121212]/85 backdrop-blur-xl border transition-all duration-300 w-full h-full ${
        isHovered
          ? 'border-[#D9FF00]/60 shadow-[0_12px_40px_rgba(217,255,0,0.2)]'
          : 'border-white/[0.08] shadow-xl'
      }`}
    >
      {/* 1. Cursor Spotlight Light */}
      <div
        className="pointer-events-none absolute -inset-px rounded-[20px] sm:rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        style={{
          background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(217, 255, 0, 0.14), transparent 80%)`,
        }}
      />

      {/* 2. Glass Reflection Sweep */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out z-10" />

      {/* Card Content Container */}
      <div className="relative z-20 flex-1 flex flex-col justify-between">
        <div>
          {/* Module Header */}
          <div className="flex items-center justify-between mb-2 sm:mb-4 gap-1">
            <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-widest text-[#D9FF00] font-mono whitespace-nowrap">
              0{index + 1}
            </span>

            <div className="flex items-center gap-1 sm:gap-2">
              {/* Pulsing Badge */}
              <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-[#D9FF00]/10 text-[#D9FF00] border border-[#D9FF00]/30 animate-pulse whitespace-nowrap shrink-0">
                {card.badge}
              </span>

              {/* Floating Animated Icon (Hidden on Mobile) */}
              <div className="hidden sm:flex w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-[#D9FF00]/10 text-[#D9FF00] items-center justify-center font-bold border border-[#D9FF00]/25 animate-float group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 shrink-0">
                <IconComponent className="w-4 h-4 text-[#D9FF00] group-hover:drop-shadow-[0_0_10px_rgba(217,255,0,0.8)] transition-all" />
              </div>
            </div>
          </div>

          {/* Title & Subtitle */}
          <h3 className="text-base sm:text-xl lg:text-lg xl:text-xl font-extrabold text-white font-heading tracking-tight mb-1.5 sm:mb-2 group-hover:text-[#D9FF00] transition-colors leading-snug line-clamp-2">
            {card.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#B8BBC5] leading-relaxed mb-3 sm:mb-5 font-normal line-clamp-2">
            {card.subtitle}
          </p>

          {/* Bullets List */}
          <div className="space-y-1.5 sm:space-y-2.5 pt-3 sm:pt-4 border-t border-white/[0.08]">
            {card.bullets.slice(0, 4).map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <div className="w-3.5 h-3.5 rounded-full bg-[#D9FF00]/15 text-[#D9FF00] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <span className="text-xs sm:text-xs text-zinc-200 font-medium leading-tight line-clamp-1">
                  {bullet}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer / Software Bar */}
      <div className="relative z-20 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-1 text-xs text-[#B8BBC5] mt-3 shrink-0">
        <span className="font-bold text-white bg-white/[0.05] px-2 py-1 rounded-md border border-white/10 font-mono text-[10px] sm:text-[11px] truncate max-w-[65%]">
          {card.softwareText}
        </span>
        <span className="text-[#D9FF00] font-bold text-[10px] sm:text-[11px] uppercase tracking-wider flex items-center gap-1 shrink-0 whitespace-nowrap">
          <Sparkles className="w-3 h-3" />
          <span>{card.badge}</span>
        </span>
      </div>
    </motion.div>
  );
};

export const CurriculumSection: React.FC<CurriculumSectionProps> = ({ onOpenEnrollment }) => {
  // Magnetic Button Effect state
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [btnPos, setBtnPos] = useState({ x: 0, y: 0 });

  const handleButtonMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
    setBtnPos({ x, y });
  };

  const handleButtonMouseLeave = () => {
    setBtnPos({ x: 0, y: 0 });
  };

  return (
    <section id="curriculum" className="pt-10 sm:pt-14 lg:pt-16 pb-10 sm:pb-14 lg:pb-16 bg-[#070707] relative overflow-hidden">
      
      {/* 1. Animated Slow Mesh Gradient Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-[#D9FF00]/30 to-emerald-500/10 blur-[120px] animate-mesh" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-gradient-to-bl from-lime-400/20 to-[#D9FF00]/20 blur-[120px] animate-mesh" style={{ animationDelay: '-10s' }} />
      </div>

      {/* 2. Soft Lime Ambient Radial Center Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] radial-subtle pointer-events-none opacity-50" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 lg:mb-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-3 sm:mb-4 backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-[#D9FF00] animate-ping" />
            <span className="text-[11px] sm:text-xs font-semibold text-zinc-300">Curriculum Roadmap</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-heading tracking-tight mb-2 sm:mb-3">
            What You'll Master
          </h2>
          
          <p className="text-[#B8BBC5] text-xs sm:text-base leading-relaxed max-w-2xl mx-auto font-normal">
            Everything you need to become a professional video editor and AI-powered content creator from scratch.
          </p>
        </motion.div>

      {/* 4 Cards in 1 Row on Desktop (lg:grid-cols-4), 2x2 on Tablet, 1-col on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-5 relative items-stretch">
          {CURRICULUM_CARDS.map((card, index) => (
            <CurriculumCardItem key={card.id} card={card} index={index} />
          ))}
        </div>

        {/* Magnetic Button CTA */}
        <div className="mt-6 sm:mt-8 text-center">
          <motion.button
            ref={buttonRef}
            onMouseMove={handleButtonMouseMove}
            onMouseLeave={handleButtonMouseLeave}
            animate={{ x: btnPos.x, y: btnPos.y }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, mass: 0.5 }}
            onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
            className="group relative accent-btn w-full sm:w-auto h-[52px] sm:h-auto px-8 sm:px-9 py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider inline-flex items-center justify-center gap-3 cursor-pointer shadow-[0_0_25px_rgba(217,255,0,0.35)] hover:shadow-[0_0_35px_rgba(217,255,0,0.55)] transition-shadow duration-300"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </motion.button>
        </div>

      </div>
    </section>
  );
};
