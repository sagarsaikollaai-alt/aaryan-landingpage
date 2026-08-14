import React, { useState, useRef, useEffect } from 'react';
import { GraduationCap, Video, TrendingUp, Wallet, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { scrollToCourses } from '../utils/scroll';

interface SegmentData {
  id: number;
  number: string;
  badge: string;
  title: string;
  icon: React.ElementType;
  description: string;
  highlights: string[];
  angleRange: [number, number]; // [startDeg, endDeg]
  color: string;
}

const SEGMENTS: SegmentData[] = [
  {
    id: 0,
    number: '01',
    badge: 'Step 01',
    title: 'Learn',
    icon: GraduationCap,
    description: 'Master AI tools and professional video editing from beginner to advanced.',
    highlights: ['ChatGPT & Claude Prompting', 'Premiere Pro & After Effects', '10x AI Editing Workflows'],
    angleRange: [-80, -10],
    color: '#D9FF00'
  },
  {
    id: 1,
    number: '02',
    badge: 'Step 02',
    title: 'Create',
    icon: Video,
    description: 'Build real projects, social media content, and a strong portfolio.',
    highlights: ['4K Raw Footage Edits', 'Cinematic Motion Graphics', 'Viral Reels & Youtube Edits'],
    angleRange: [10, 80],
    color: '#D9FF00'
  },
  {
    id: 2,
    number: '03',
    badge: 'Step 03',
    title: 'Grow',
    icon: TrendingUp,
    description: 'Grow your audience, personal brand, and freelance opportunities.',
    highlights: ['Social Media SEO', 'Personal Branding Playbook', 'High-Ticket Positioning'],
    angleRange: [100, 170],
    color: '#D9FF00'
  },
  {
    id: 3,
    number: '04',
    badge: 'Step 04',
    title: 'Earn',
    icon: Wallet,
    description: 'Start freelancing, land clients, build an agency, and generate recurring income.',
    highlights: ['Client Acquisition System', '₹50,000/- Per Month Freelancing Framework', 'Agency Roadmap & Contracts'],
    angleRange: [190, 260],
    color: '#D9FF00'
  }
];

// SVG Helper for arc calculation
function describeArcSegment(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngleDeg: number,
  endAngleDeg: number
) {
  const startRad = ((startAngleDeg - 90) * Math.PI) / 180;
  const endRad = ((endAngleDeg - 90) * Math.PI) / 180;

  const x1 = cx + outerR * Math.cos(startRad);
  const y1 = cy + outerR * Math.sin(startRad);
  const x2 = cx + outerR * Math.cos(endRad);
  const y2 = cy + outerR * Math.sin(endRad);

  const x3 = cx + innerR * Math.cos(endRad);
  const y3 = cy + innerR * Math.sin(endRad);
  const x4 = cx + innerR * Math.cos(startRad);
  const y4 = cy + innerR * Math.sin(startRad);

  const largeArcFlag = endAngleDeg - startAngleDeg <= 180 ? '0' : '1';

  return `
    M ${x1} ${y1}
    A ${outerR} ${outerR} 0 ${largeArcFlag} 1 ${x2} ${y2}
    L ${x3} ${y3}
    A ${innerR} ${innerR} 0 ${largeArcFlag} 0 ${x4} ${y4}
    Z
  `;
}

const MOBILE_STEP_DESCRIPTIONS = [
  "Master Premiere Pro & AI tools",
  "Build real-world projects & your portfolio",
  "Grow your audience & personal brand",
  "Start freelancing and build a sustainable income"
];

interface Mobile3DRoadmapProps {
  onOpenEnrollment?: (planId?: string) => void;
}

const Mobile3DCreatorRoadmap: React.FC<Mobile3DRoadmapProps> = ({ onOpenEnrollment }) => {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const pauseTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-cycle through steps (16 seconds loop total, ~4 seconds per step)
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleNodeClick = (index: number) => {
    setActiveStep(index);
    setIsPaused(true);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    // Pause for 3.5 seconds on tap, then resume auto-cycle
    pauseTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 3500);
  };

  const activeSegmentData = SEGMENTS[activeStep];

  const nodes = [
    { id: 0, label: 'Learn', icon: GraduationCap, emoji: '🎓', badge: 'Step 01', posClass: 'top-1 left-1/2 -translate-x-1/2' },
    { id: 1, label: 'Create', icon: Video, emoji: '🎥', badge: 'Step 02', posClass: 'top-1/2 right-1 -translate-y-1/2' },
    { id: 2, label: 'Grow', icon: TrendingUp, emoji: '📈', badge: 'Step 03', posClass: 'bottom-1 left-1/2 -translate-x-1/2' },
    { id: 3, label: 'Earn', icon: Wallet, emoji: '💰', badge: 'Step 04', posClass: 'top-1/2 left-1 -translate-y-1/2' },
  ];

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center px-2">
      {/* 3D CIRCULAR CONTAINER */}
      <div className="relative w-[300px] h-[300px] flex items-center justify-center my-2 select-none">
        
        {/* Soft Radial Green Glow Behind Animation */}
        <div className="absolute inset-0 m-auto w-[200px] h-[200px] bg-[#D9FF00]/15 rounded-full blur-[50px] pointer-events-none" />

        {/* Ambient Moving Particles */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="w-full h-full relative"
          >
            <div className="w-1.5 h-1.5 bg-[#D9FF00] rounded-full shadow-[0_0_8px_#D9FF00] absolute top-6 left-12 opacity-80" />
            <div className="w-2 h-2 bg-[#D9FF00] rounded-full shadow-[0_0_10px_#D9FF00] absolute bottom-8 right-14 opacity-60" />
            <div className="w-1 h-1 bg-white rounded-full shadow-[0_0_6px_#ffffff] absolute top-1/2 right-4 opacity-50" />
          </motion.div>
        </div>

        {/* Outer Circular Orbit Ring with Energy Arc */}
        <div className="absolute inset-2 flex items-center justify-center pointer-events-none">
          <svg viewBox="0 0 300 300" className="w-full h-full overflow-visible">
            <defs>
              <filter id="mobileNeonGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <linearGradient id="orbitEnergyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#D9FF00" stopOpacity="1" />
                <stop offset="60%" stopColor="#D9FF00" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D9FF00" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Orbit Base Line */}
            <circle cx="150" cy="150" r="112" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" fill="none" />
            <circle cx="150" cy="150" r="112" stroke="rgba(217, 255, 0, 0.15)" strokeWidth="1" strokeDasharray="6 8" fill="none" />

            {/* Continuous Travelling Energy Line Arc */}
            <motion.circle
              cx="150"
              cy="150"
              r="112"
              stroke="url(#orbitEnergyGrad)"
              strokeWidth="3.5"
              fill="none"
              strokeDasharray="120 583"
              filter="url(#mobileNeonGlow)"
              animate={{ strokeDashoffset: [0, -703.7] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </div>

        {/* CENTER GLOWING DISC */}
        <motion.div
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-[125px] h-[125px] rounded-full bg-[#121212]/90 backdrop-blur-xl border border-[#D9FF00]/40 shadow-[0_0_35px_rgba(217,255,0,0.25)] flex flex-col items-center justify-center p-2 text-center z-10 pointer-events-none"
        >
          <div className="w-7 h-7 rounded-full bg-[#D9FF00]/10 border border-[#D9FF00]/40 flex items-center justify-center mb-1 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-[#D9FF00]" />
          </div>
          <h3 className="text-[13px] font-extrabold text-white tracking-tight font-heading leading-tight">
            Aaryan Media
          </h3>
          <p className="text-[8px] font-bold text-[#D9FF00] tracking-widest uppercase mt-0.5 font-mono">
            YOUR CREATOR JOURNEY
          </p>
        </motion.div>

        {/* 4 FLOATING NODES */}
        {nodes.map((node) => {
          const isActive = activeStep === node.id;

          return (
            <motion.div
              key={`node-${node.id}`}
              onClick={() => handleNodeClick(node.id)}
              animate={{
                scale: isActive ? 1.12 : 1,
                y: isActive ? -4 : 0,
              }}
              transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
              className={`absolute ${node.posClass} z-20 cursor-pointer`}
            >
              {/* Soft Pulse Ring when active */}
              {isActive && (
                <span className="absolute -inset-1 rounded-full bg-[#D9FF00]/30 animate-ping pointer-events-none" />
              )}

              {/* Floating Glass Button */}
              <div
                className={`relative px-3 py-1.5 rounded-full flex items-center gap-1.5 backdrop-blur-md border shadow-lg text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#181812] border-[#D9FF00] text-white shadow-[0_0_20px_rgba(217,255,0,0.5)] z-30'
                    : 'bg-[#141414]/90 border-white/[0.08] text-zinc-300 hover:border-white/20'
                }`}
              >
                <span className="text-sm">{node.emoji}</span>
                <span className={`text-[12px] font-extrabold font-heading ${isActive ? 'text-[#D9FF00]' : 'text-white'}`}>
                  {node.label}
                </span>

                {isActive && (
                  <motion.div
                    animate={{ rotate: [-8, 8, 0] }}
                    transition={{ duration: 0.5 }}
                    className="w-2 h-2 rounded-full bg-[#D9FF00] shadow-[0_0_8px_#D9FF00] ml-0.5"
                  />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ACTIVE STEP DESCRIPTION CARD BELOW THE CIRCLE */}
      <div className="w-full mt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={`step-desc-${activeStep}`}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            className="w-full bg-[#121212]/90 border border-[#D9FF00]/30 rounded-[20px] p-4 shadow-xl backdrop-blur-xl relative overflow-hidden text-left"
          >
            {/* Ambient Corner Glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#D9FF00]/10 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#D9FF00]/15 text-[#D9FF00] border border-[#D9FF00]/30">
                  {nodes[activeStep].badge}
                </span>
                <span className="text-sm font-extrabold text-white font-heading">
                  {nodes[activeStep].emoji} {nodes[activeStep].label}
                </span>
              </div>

              {/* Progress Indicator Dots */}
              <div className="flex items-center gap-1">
                {nodes.map((n) => (
                  <button
                    key={`dot-${n.id}`}
                    onClick={() => handleNodeClick(n.id)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeStep === n.id ? 'w-5 bg-[#D9FF00]' : 'w-1.5 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Active Description Headline */}
            <h4 className="text-[15px] font-extrabold text-white font-heading leading-snug mb-2">
              {MOBILE_STEP_DESCRIPTIONS[activeStep]}
            </h4>

            <p className="text-[12px] text-[#A1A1AA] leading-relaxed mb-3 font-normal">
              {activeSegmentData.description}
            </p>

            {/* Key Highlights */}
            <div className="pt-2.5 border-t border-white/[0.08] space-y-1.5">
              {activeSegmentData.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-zinc-200">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D9FF00] shrink-0" />
                  <span className="text-[11px] font-medium">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Mobile CTA Button */}
        <div className="mt-4 w-full">
          <button
            onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
            className="accent-btn w-full h-[48px] rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-[#D9FF00]/20"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface CareerWheelSectionProps {
  onOpenEnrollment?: (planId?: string) => void;
}

export const CareerWheelSection: React.FC<CareerWheelSectionProps> = ({ onOpenEnrollment }) => {
  const [activeSegment, setActiveSegment] = useState<number>(0);
  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse 3D Parallax state
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Subtle tilt within -8 to 8 degrees
    const rotX = -(y / (rect.height / 2)) * 8;
    const rotY = (x / (rect.width / 2)) * 8;

    setTilt({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHoveredSegment(null);
  };

  // Auto-cycle through segments if user hasn't interacted recently
  useEffect(() => {
    const timer = setInterval(() => {
      if (hoveredSegment === null) {
        setActiveSegment((prev) => (prev + 1) % 4);
      }
    }, 4500);
    return () => clearInterval(timer);
  }, [hoveredSegment]);

  const currentDisplaySegment = hoveredSegment !== null ? hoveredSegment : activeSegment;

  return (
    <section 
      id="career-wheel" 
      className="pt-5 sm:pt-6 lg:pt-8 pb-5 sm:pb-6 lg:pb-8 bg-[#090909] text-white relative overflow-hidden select-none border-y border-white/[0.06]"
    >
      {/* Background Dotted Grid Texture */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.2) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />

      {/* Soft Center Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[600px] h-[500px] sm:h-[600px] bg-[#D9FF00]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-3 sm:mb-4 lg:mb-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1 rounded-full bg-white/[0.05] border border-white/10 mb-2 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-[#D9FF00]" />
            <span className="text-[11px] sm:text-xs font-semibold text-zinc-300 tracking-wide">
              Interactive Career Roadmap
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-heading mb-1.5 leading-tight">
            Learn. Create. Grow. Earn.
          </h2>

          <p className="text-[#A1A1AA] text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed font-normal">
            A proven roadmap that takes you from learning skills to building a profitable creator career.
          </p>
        </div>

        {/* 1. CENTERED ROTATING CIRCULAR ROADMAP WHEEL */}
        <div className="flex flex-col items-center justify-center my-1 sm:my-2 relative">
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative perspective-[1000px] flex items-center justify-center"
          >
            <motion.div
              animate={{
                rotateX: tilt.x,
                rotateY: tilt.y,
              }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              className="relative w-[180px] h-[180px] sm:w-[220px] sm:h-[220px] lg:w-[240px] lg:h-[240px] flex items-center justify-center transition-transform duration-300"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Outer Glowing Ring */}
              <div className="absolute inset-0 rounded-full border border-white/10 bg-gradient-to-tr from-white/[0.02] to-[#D9FF00]/[0.05] pointer-events-none animate-pulse" />
              
              {/* Rotating Dashed Outer Accent Ring */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 sm:-inset-6 rounded-full border border-dashed border-[#D9FF00]/20 pointer-events-none"
              />

              {/* Orbiting Particle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-3 sm:-inset-6 pointer-events-none"
              >
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#D9FF00] rounded-full shadow-[0_0_12px_#D9FF00] absolute -top-1 sm:-top-1.5 left-1/2 -translate-x-1/2" />
              </motion.div>

              {/* Interactive SVG Wheel Arcs */}
              <svg 
                viewBox="0 0 600 600" 
                className="w-full h-full drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)] cursor-pointer overflow-visible"
              >
                <defs>
                  {/* Linear Gradient for Segments */}
                  <linearGradient id="activeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D9FF00" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#D9FF00" stopOpacity="0.08" />
                  </linearGradient>

                  <linearGradient id="defaultGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1C1C24" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#121212" stopOpacity="0.9" />
                  </linearGradient>

                  {/* Glow filter */}
                  <filter id="limeGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Render 4 Wheel Arc Segments */}
                {SEGMENTS.map((seg) => {
                  const isCurrent = currentDisplaySegment === seg.id;
                  const innerR = 115;
                  const outerR = isCurrent ? 232 : 218;

                  const midAngleDeg = (seg.angleRange[0] + seg.angleRange[1]) / 2;
                  const midRad = ((midAngleDeg - 90) * Math.PI) / 180;
                  const badgeR = isCurrent ? 175 : 166;
                  const badgeX = 300 + badgeR * Math.cos(midRad);
                  const badgeY = 300 + badgeR * Math.sin(midRad);

                  const pathD = describeArcSegment(
                    300,
                    300,
                    innerR,
                    outerR,
                    seg.angleRange[0],
                    seg.angleRange[1]
                  );

                  const IconComp = seg.icon;

                  return (
                    <g 
                      key={seg.id}
                      onClick={() => setActiveSegment(seg.id)}
                      onMouseEnter={() => setHoveredSegment(seg.id)}
                      onMouseLeave={() => setHoveredSegment(null)}
                      className="transition-all duration-300"
                    >
                      {/* Arc Sector */}
                      <path
                        d={pathD}
                        fill={isCurrent ? 'url(#activeGradient)' : 'url(#defaultGradient)'}
                        stroke={isCurrent ? '#D9FF00' : 'rgba(255, 255, 255, 0.08)'}
                        strokeWidth={isCurrent ? 2.5 : 1}
                        filter={isCurrent ? 'url(#limeGlow)' : undefined}
                        className="transition-all duration-300 ease-out cursor-pointer hover:opacity-95"
                      />

                      {/* Icon Node Badge */}
                      <g 
                        transform={`translate(${badgeX}, ${badgeY})`} 
                        className="cursor-pointer"
                      >
                        <circle
                          r={isCurrent ? 26 : 22}
                          fill={isCurrent ? '#D9FF00' : '#18181E'}
                          stroke={isCurrent ? '#D9FF00' : 'rgba(255, 255, 255, 0.15)'}
                          strokeWidth={2}
                          className="transition-all duration-300 shadow-xl"
                        />
                        <foreignObject
                          x={isCurrent ? -16 : -14}
                          y={isCurrent ? -16 : -14}
                          width={isCurrent ? 32 : 28}
                          height={isCurrent ? 32 : 28}
                          className="pointer-events-none"
                        >
                          <div className="w-full h-full flex items-center justify-center">
                            <IconComp 
                              className={`transition-colors duration-300 ${
                                isCurrent ? 'w-5 h-5 text-black' : 'w-4 h-4 text-zinc-300'
                              }`} 
                            />
                          </div>
                        </foreignObject>
                      </g>
                    </g>
                  );
                })}
              </svg>

              {/* Center Circle Element */}
              <div 
                className="absolute inset-0 m-auto w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] lg:w-[120px] lg:h-[120px] rounded-full bg-[#121212]/90 backdrop-blur-xl border-2 border-[#D9FF00]/50 shadow-[0_0_35px_rgba(217,255,0,0.25)] flex flex-col items-center justify-center p-1.5 text-center z-20 pointer-events-none animate-pulse-subtle"
                style={{ transform: 'translateZ(30px)' }}
              >
                <div className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-[#D9FF00]/10 border border-[#D9FF00]/40 flex items-center justify-center mb-0.5">
                  <Sparkles className="w-2.5 h-2.5 text-[#D9FF00]" />
                </div>
                <h3 className="text-[11px] sm:text-xs font-bold text-white font-heading tracking-tight leading-tight">
                  Aaryan Media
                </h3>
                <p className="text-[7px] sm:text-[8px] text-[#D9FF00] font-semibold mt-0.5 uppercase tracking-wider">
                  Creator Journey
                </p>
              </div>

            </motion.div>
          </div>
        </div>

        {/* Connecting Vertical Line Indicator on Desktop */}
        <div className="hidden lg:flex flex-col items-center my-1">
          <div className="w-px h-4 bg-gradient-to-b from-[#D9FF00] to-transparent opacity-60" />
        </div>

        {/* 2. HORIZONTAL ROADMAP CARDS ROW */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 my-2 sm:my-3 relative items-stretch">
          {SEGMENTS.map((seg, idx) => {
            const isCurrent = currentDisplaySegment === seg.id;
            const IconComp = seg.icon;

            return (
              <div key={seg.id} className="relative flex flex-col h-full">
                <motion.div
                  onClick={() => setActiveSegment(seg.id)}
                  onMouseEnter={() => setHoveredSegment(seg.id)}
                  onMouseLeave={() => setHoveredSegment(null)}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className={`w-full p-2.5 sm:p-5 lg:p-5 rounded-[16px] sm:rounded-[20px] cursor-pointer transition-all duration-300 border flex flex-col justify-between h-full relative overflow-hidden backdrop-blur-xl ${
                    isCurrent
                      ? 'bg-[#121212] border-[#D9FF00] shadow-[0_10px_30px_rgba(217,255,0,0.18)]'
                      : 'bg-[#121212]/60 border-white/[0.08] hover:border-white/20'
                  }`}
                >
                  {/* Subtle Background Glow when Active */}
                  {isCurrent && (
                    <div className="pointer-events-none absolute -inset-full bg-gradient-to-tr from-[#D9FF00]/10 via-transparent to-transparent opacity-50" />
                  )}

                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between mb-2 sm:mb-3">
                      <div 
                        className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isCurrent 
                            ? 'bg-[#D9FF00] text-black font-bold shadow-md shadow-[#D9FF00]/30' 
                            : 'bg-white/[0.06] text-zinc-400 border border-white/10'
                        }`}
                      >
                        <IconComp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </div>

                      <div className="flex items-center gap-1">
                        <span className={`text-[8px] sm:text-[9px] font-bold uppercase tracking-widest px-1.5 sm:px-2 py-0.5 rounded-full ${
                          isCurrent 
                            ? 'bg-[#D9FF00]/10 text-[#D9FF00] border border-[#D9FF00]/30' 
                            : 'bg-white/5 text-zinc-500'
                        }`}>
                          {seg.badge}
                        </span>
                        <span className="text-[10px] sm:text-xs font-mono font-semibold text-zinc-500">
                          {seg.number}
                        </span>
                      </div>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-sm sm:text-xl font-bold text-white font-heading tracking-tight mb-1 sm:mb-1.5 flex items-center justify-between">
                      <span>{seg.title}</span>
                      {/* Connecting Arrow for Next Step on Desktop Header */}
                      {idx < SEGMENTS.length - 1 && (
                        <ArrowRight className="hidden lg:block w-4 h-4 text-zinc-600 group-hover:text-[#D9FF00] transition-colors" />
                      )}
                    </h3>

                    {/* Description */}
                    <p className="text-[10px] sm:text-xs text-[#A1A1AA] leading-tight sm:leading-relaxed mb-2 sm:mb-3 line-clamp-2 sm:line-clamp-none">
                      {seg.description}
                    </p>

                    {/* Highlight Bullets */}
                    <div className="space-y-1 sm:space-y-1.5 pt-2 border-t border-white/10">
                      {seg.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-1.5 text-[10px] sm:text-xs text-zinc-200">
                          <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D9FF00] shrink-0 mt-0.5" />
                          <span className="text-[9px] sm:text-[11px] leading-tight text-zinc-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* 3. CENTERED JOIN NOW CTA BUTTON */}
        <div className="mt-3 sm:mt-4 text-center">
          <button
            onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
            className="accent-btn inline-flex h-[36px] sm:h-[48px] px-5 sm:px-10 py-2 sm:py-3.5 rounded-full text-[11px] sm:text-sm font-bold uppercase tracking-wider items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-[#D9FF00]/20 hover:scale-[1.02] transition-transform"
          >
            <span>JOIN NOW</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
