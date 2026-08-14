import React, { useState } from 'react';
import { STUDENT_VIDEOS } from '../data/landingData';
import { Play, X, Youtube, ExternalLink } from 'lucide-react';

export const StudentVideoPlayerSection: React.FC = () => {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const activeVideo = STUDENT_VIDEOS.find(v => v.id === activeVideoId);

  return (
    <section id="testimonials" className="block pt-8 sm:pt-14 lg:pt-16 pb-8 sm:pb-14 lg:pb-16 bg-[#070707] relative overflow-hidden">
      
      {/* Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] radial-subtle pointer-events-none opacity-40"></div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto mb-5 sm:mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] mb-2 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9FF00]"></span>
            <span className="text-[10px] sm:text-xs font-medium text-zinc-300">Video Proof</span>
          </div>
          <h2 className="text-xl sm:text-4xl lg:text-5xl font-extrabold text-white font-heading tracking-tight">
            Student Video Reviews
          </h2>
          <p className="text-[#B8BBC5] text-xs sm:text-base mt-1.5 sm:mt-3">
            Hear directly from students who transformed their careers with Aaryan Media.
          </p>
        </div>

        {/* Responsive Grid of Video Review Cards - 2 cols on mobile for compact sizing */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 text-left max-w-6xl mx-auto">
          {STUDENT_VIDEOS.map((video) => (
            <div
              key={video.id}
              className="w-full glass-card rounded-[14px] sm:rounded-[24px] border border-white/[0.08] overflow-hidden group flex flex-col justify-between hover:border-[#D9FF00]/40 transition-all bg-[#121212]/80"
            >
              {/* Thumbnail Container with Play Overlay */}
              <div className="relative aspect-[9/13] sm:aspect-video w-full bg-black overflow-hidden group/thumb">
                <img
                  src={video.thumbnail}
                  alt={video.studentName}
                  className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500 opacity-90"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Play Button Overlay */}
                <button
                  onClick={() => setActiveVideoId(video.id)}
                  className="absolute inset-0 m-auto w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#D9FF00] text-black flex items-center justify-center shadow-lg shadow-[#D9FF00]/20 group-hover/thumb:scale-110 transition-transform cursor-pointer z-10"
                  aria-label={`Watch ${video.studentName}`}
                >
                  <Play className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-black ml-0.5" />
                </button>

                {/* Duration Tag */}
                <span className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 text-[8px] sm:text-[10px] font-mono font-bold text-white/90 bg-red-600/90 backdrop-blur-md px-1.5 py-0.5 rounded-md border border-white/10 flex items-center gap-0.5 sm:gap-1">
                  <Youtube className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-white" />
                  SHORTS
                </span>

                {/* Tag Callout */}
                <span className="absolute bottom-1.5 left-1.5 sm:bottom-3 sm:left-3 text-[8px] sm:text-[11px] font-bold text-[#D9FF00] bg-black/80 backdrop-blur-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-[#D9FF00]/30 line-clamp-1 max-w-[85%]">
                  {video.achievement}
                </span>
              </div>

              {/* Details & Watch Story Trigger */}
              <div className="p-2.5 sm:p-5 flex flex-col justify-between flex-1 space-y-1.5 sm:space-y-3">
                <div>
                  <h3 className="text-xs sm:text-base font-bold text-white font-heading line-clamp-1">
                    {video.studentName}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-[#B8BBC5] mt-0.5 font-medium line-clamp-1">
                    {video.studentRole}
                  </p>
                  <p className="text-[10px] sm:text-xs text-zinc-300 mt-1 sm:mt-2 line-clamp-2 leading-tight sm:leading-relaxed italic">
                    "{video.quote}"
                  </p>
                </div>

                <div className="pt-2 sm:pt-3 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-[8px] sm:text-[11px] text-[#7A7A7A] font-medium hidden xs:inline">Verified</span>
                  <button
                    onClick={() => setActiveVideoId(video.id)}
                    className="text-[10px] sm:text-xs font-bold text-[#D9FF00] hover:text-white flex items-center gap-1 transition-colors cursor-pointer ml-auto"
                  >
                    <span>▶ Watch</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Button link to view many more reviews on YouTube */}
        <div className="mt-6 sm:mt-12 text-center">
          <a
            href="https://www.youtube.com/@sagarsaikolla"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-full bg-[#121212] border border-[#D9FF00]/40 text-[#D9FF00] hover:bg-[#D9FF00] hover:text-black font-bold text-[11px] sm:text-sm tracking-wider uppercase transition-all shadow-lg hover:shadow-[0_0_25px_rgba(217,255,0,0.4)] cursor-pointer group"
          >
            <Youtube className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-red-500 group-hover:text-black transition-colors" />
            <span>More Reviews on YouTube</span>
            <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
          </a>
        </div>

      </div>

      {/* Interactive Video Modal when a student review is clicked */}
      {activeVideo && (
        <div 
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveVideoId(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in"
        >
          <div className="relative w-full max-w-lg bg-[#0D0D14] rounded-[24px] border border-white/20 overflow-hidden shadow-2xl flex flex-col">
            
            {/* Modal Header */}
            <div className="p-3.5 sm:p-4 bg-[#08080C] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#D9FF00]"></div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-white font-heading">
                    {activeVideo.studentName} — Video Review
                  </h3>
                  <p className="text-[11px] text-[#D9FF00] font-semibold">{activeVideo.studentRole}</p>
                </div>
              </div>

              <button
                onClick={() => setActiveVideoId(null)}
                className="w-8 h-8 rounded-full bg-white/10 text-zinc-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Embedded YouTube Shorts Player */}
            <div className="relative aspect-[9/16] max-h-[65vh] w-full bg-black mx-auto flex items-center justify-center">
              {activeVideo.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1`}
                  title={activeVideo.studentName}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activeVideo.videoUrl}
                  poster={activeVideo.thumbnail}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            {/* Modal Footer Link */}
            <div className="p-3.5 bg-[#08080C] border-t border-white/10 flex items-center justify-between gap-2">
              <p className="text-xs text-zinc-300 italic line-clamp-1">
                "{activeVideo.quote}"
              </p>
              {activeVideo.youtubeUrl && (
                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-[11px] font-bold text-[#D9FF00] hover:underline flex items-center gap-1"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

          </div>
        </div>
      )}

    </section>
  );
};



