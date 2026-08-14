import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  Sparkles,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { scrollToCourses } from '../utils/scroll';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface CustomVideoPlayerProps {
  videoId: string;
  thumbnailUrl?: string;
  title?: string;
  subtitle?: string;
  durationText?: string;
  onOpenEnrollment?: () => void;
}

export const CustomVideoPlayer: React.FC<CustomVideoPlayerProps> = ({
  videoId,
  thumbnailUrl,
  title,
  subtitle,
  durationText = "3:12",
  onOpenEnrollment,
}) => {
  const [playerState, setPlayerState] = useState<'idle' | 'playing' | 'paused' | 'ended'>('idle');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const getYouTubeId = (input: string) => {
    if (!input) return 'owGqObawce8';
    const match = input.match(/(?:v=|v\/|embed\/|youtu\.be\/|\/v\/|\/e\/|watch\?v=)([^#&?]*)/);
    return match && match[1].length === 11 ? match[1] : input;
  };

  const cleanVideoId = getYouTubeId(videoId);

  const containerRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<any>(null);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Load YouTube Iframe API dynamically
  useEffect(() => {
    let isMounted = true;

    const initYTPlayer = () => {
      if (!isMounted || !window.YT || !window.YT.Player) return;

      if (ytPlayerRef.current) {
        ytPlayerRef.current.destroy();
      }

      ytPlayerRef.current = new window.YT.Player(`yt-player-${cleanVideoId}`, {
        videoId: cleanVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0, // Disable native YT controls
          modestbranding: 1, // Minimize YT branding
          rel: 0, // Disable related videos from other channels
          showinfo: 0,
          iv_load_policy: 3, // Disable annotations
          disablekb: 1, // Disable keyboard shortcuts inside iframe
          fs: 0, // Disable native YT fullscreen button
          playsinline: 1,
          cc_load_policy: 0,
        },
        events: {
          onReady: (event: any) => {
            if (isMounted) {
              setDuration(event.target.getDuration() || 0);
            }
          },
          onStateChange: (event: any) => {
            if (!isMounted) return;

            // YT.PlayerState: ENDED (0), PLAYING (1), PAUSED (2), BUFFERING (3)
            if (event.data === window.YT.PlayerState.PLAYING) {
              setPlayerState('playing');
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setPlayerState('paused');
            } else if (event.data === window.YT.PlayerState.ENDED) {
              setPlayerState('ended');
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initYTPlayer();
    } else {
      // Check if tag is already inserted
      const existingScript = document.getElementById('yt-iframe-api');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.id = 'yt-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      }

      const previousCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (previousCallback) previousCallback();
        initYTPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch (e) {
          // ignore
        }
      }
    };
  }, [videoId]);

  // Sync progress & time during playback
  useEffect(() => {
    if (playerState === 'playing') {
      progressTimerRef.current = setInterval(() => {
        if (ytPlayerRef.current && typeof ytPlayerRef.current.getCurrentTime === 'function') {
          const cur = ytPlayerRef.current.getCurrentTime() || 0;
          const dur = ytPlayerRef.current.getDuration() || 0;
          setCurrentTime(cur);
          if (dur > 0) setDuration(dur);
        }
      }, 300);
    } else {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    }

    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [playerState]);

  // Fullscreen change listener
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Controls auto-hide timeout
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);

    if (playerState === 'playing') {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    }
  };

  const handlePlay = () => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
      ytPlayerRef.current.playVideo();
      setPlayerState('playing');
    }
  };

  const handlePause = () => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.pauseVideo === 'function') {
      ytPlayerRef.current.pauseVideo();
      setPlayerState('paused');
    }
  };

  const handleTogglePlay = () => {
    if (playerState === 'playing') {
      handlePause();
    } else {
      handlePlay();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTime = parseFloat(e.target.value);
    setCurrentTime(seekTime);
    if (ytPlayerRef.current && typeof ytPlayerRef.current.seekTo === 'function') {
      ytPlayerRef.current.seekTo(seekTime, true);
    }
  };

  const handleToggleMute = () => {
    if (!ytPlayerRef.current) return;
    if (isMuted) {
      ytPlayerRef.current.unMute();
      setIsMuted(false);
    } else {
      ytPlayerRef.current.mute();
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setVolume(val);
    if (ytPlayerRef.current && typeof ytPlayerRef.current.setVolume === 'function') {
      ytPlayerRef.current.setVolume(val);
      if (val === 0) {
        setIsMuted(true);
      } else if (isMuted) {
        ytPlayerRef.current.unMute();
        setIsMuted(false);
      }
    }
  };

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleReplay = () => {
    if (ytPlayerRef.current && typeof ytPlayerRef.current.seekTo === 'function') {
      ytPlayerRef.current.seekTo(0, true);
      ytPlayerRef.current.playVideo();
      setPlayerState('playing');
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        if (playerState === 'playing') setShowControls(false);
      }}
      className="relative w-full rounded-[16px] sm:rounded-[24px] overflow-hidden bg-[#070707] border border-[#D9FF00]/30 shadow-[0_0_20px_rgba(217,255,0,0.15)] transition-all duration-300 group select-none max-w-full"
    >
      {/* Aspect Ratio Container (Strict 16:9 aspect ratio on all viewports) */}
      <div className="relative w-full aspect-video bg-black overflow-hidden flex items-center justify-center">

        {/* YOUTUBE IFRAME CONTAINER (Pointer Events Disabled so clicks hit our overlay) */}
        <div className="absolute inset-0 w-full h-full pointer-events-none scale-[1.01]">
          <div id={`yt-player-${cleanVideoId}`} className="w-full h-full" />
        </div>

        {/* OVERLAY 1: IDLE / START THUMBNAIL SCREEN */}
        {playerState === 'idle' && (
          <div
            onClick={handlePlay}
            className="absolute inset-0 z-20 cursor-pointer flex flex-col justify-between p-2.5 sm:p-8 bg-cover bg-center transition-transform duration-700"
            style={thumbnailUrl ? { backgroundImage: `url(${thumbnailUrl})` } : undefined}
          >
            {/* Dark Gradient Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/30 group-hover:bg-black/30 transition-colors duration-500" />

            {/* Top Bar inside Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-md">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D9FF00]" />
                <span className="text-[10px] sm:text-[11px] font-mono font-bold text-white uppercase tracking-wider">
                  Course Preview
                </span>
              </div>

              {durationText && (
                <div className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-md">
                  <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-zinc-400" />
                  <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-zinc-300">
                    {durationText}
                  </span>
                </div>
              )}
            </div>

            {/* Center Glowing Play Button */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center my-auto">
              <div className="relative mb-1.5 sm:mb-4">
                <div className="absolute -inset-2 rounded-full bg-[#D9FF00]/30 animate-pulse blur-md" />
                <div className="w-11 h-11 sm:w-20 sm:h-20 rounded-full bg-[#D9FF00] text-black flex items-center justify-center shadow-[0_0_30px_rgba(217,255,0,0.8)] group-hover:scale-110 group-hover:shadow-[0_0_60px_rgba(217,255,0,0.95)] transition-all duration-300">
                  <Play className="w-5 h-5 sm:w-9 sm:h-9 fill-black ml-0.5 sm:ml-1" />
                </div>
              </div>

              {title && (
                <h3 className="text-xs sm:text-2xl font-extrabold text-white font-heading tracking-tight drop-shadow-md">
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className="text-[10px] sm:text-sm text-zinc-300 mt-0.5 sm:mt-1 max-w-md font-normal drop-shadow hidden xs:block sm:block">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Bottom Bar inside Overlay */}
            <div className="relative z-10 text-left pt-1 sm:pt-2 border-t border-white/10 flex items-center justify-between">
              <span className="text-[9px] sm:text-[11px] text-zinc-400 font-medium truncate">
                Click anywhere to start video
              </span>
              <span className="text-[9px] sm:text-[11px] font-bold text-[#D9FF00] uppercase tracking-wider font-mono">
                Aaryan Media
              </span>
            </div>
          </div>
        )}

        {/* OVERLAY 2: TRANSPARENT TAP TO PAUSE/PLAY WHEN PLAYING */}
        {(playerState === 'playing' || playerState === 'paused') && (
          <div
            onClick={handleTogglePlay}
            className="absolute inset-0 z-10 cursor-pointer"
          />
        )}

        {/* OVERLAY 3: ENDED SCREEN */}
        {playerState === 'ended' && (
          <div className="absolute inset-0 z-30 bg-[#070707]/95 backdrop-blur-xl flex flex-col items-center justify-center p-2.5 sm:p-6 text-center">
            {/* Soft Ambient Glow */}
            <div className="absolute w-32 h-32 sm:w-64 sm:h-64 bg-[#D9FF00]/15 rounded-full blur-2xl sm:blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-md w-full px-1.5 sm:px-0">
              <div className="w-7 h-7 sm:w-12 sm:h-12 rounded-lg sm:rounded-2xl bg-[#D9FF00]/10 border border-[#D9FF00]/30 text-[#D9FF00] flex items-center justify-center mx-auto mb-1 sm:mb-4">
                <Sparkles className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>

              <h3 className="text-xs xs:text-sm sm:text-3xl font-extrabold text-white font-heading tracking-tight mb-0.5 sm:mb-2">
                Ready to Start Learning?
              </h3>
              <p className="text-[10px] sm:text-sm text-[#B8BBC5] leading-tight sm:leading-relaxed mb-2 sm:mb-6 max-w-[290px] xs:max-w-xs sm:max-w-md mx-auto">
                Master Premiere Pro + AI Video Generation with real-world projects and practical workflows.
              </p>

              <div className="flex flex-row items-center justify-center gap-1.5 sm:gap-3">
                <button
                  onClick={() => window.open('https://course.aaryanmedia.com', '_blank', 'noopener,noreferrer')}
                  className="px-3 sm:px-6 h-[28px] xs:h-[32px] sm:h-[46px] rounded-full accent-btn text-[9px] xs:text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1 sm:gap-2 cursor-pointer shadow-lg shadow-[#D9FF00]/25 shrink-0"
                >
                  <span>JOIN NOW</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>

                <button
                  onClick={handleReplay}
                  className="px-3 sm:px-6 h-[28px] xs:h-[32px] sm:h-[46px] rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-[9px] xs:text-[10px] sm:text-xs uppercase tracking-wider flex items-center justify-center gap-1 sm:gap-2 cursor-pointer transition-colors shrink-0"
                >
                  <span>REPLAY VIDEO</span>
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-[#D9FF00]" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* BRANDED CUSTOM CONTROLS OVERLAY (Shown when playing/paused) */}
        {(playerState === 'playing' || playerState === 'paused') && (
          <div
            className={`absolute bottom-0 left-0 right-0 z-20 p-3 sm:p-4 bg-gradient-to-t from-black/95 via-black/80 to-transparent transition-opacity duration-300 ${
              showControls || isHovered || playerState === 'paused'
                ? 'opacity-100 pointer-events-auto'
                : 'opacity-0 pointer-events-none'
            }`}
          >
            {/* Custom Interactive Progress Bar */}
            <div className="relative w-full flex items-center mb-2.5 group/progress cursor-pointer">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#D9FF00] hover:h-2 transition-all"
              />
            </div>

            {/* Controls Row */}
            <div className="flex items-center justify-between text-white text-xs font-mono">
              {/* Left Side: Play/Pause + Time Display */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleTogglePlay}
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#D9FF00] hover:text-black flex items-center justify-center cursor-pointer transition-colors"
                  title={playerState === 'playing' ? 'Pause' : 'Play'}
                >
                  {playerState === 'playing' ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>

                <div className="text-[11px] sm:text-xs text-zinc-300 font-semibold tracking-wider">
                  <span>{formatTime(currentTime)}</span>
                  <span className="text-zinc-500 mx-1">/</span>
                  <span className="text-zinc-400">{formatTime(duration)}</span>
                </div>
              </div>

              {/* Right Side: Volume + Fullscreen */}
              <div className="flex items-center gap-3">
                {/* Volume Controls */}
                <div className="flex items-center gap-2 group/vol">
                  <button
                    onClick={handleToggleMute}
                    className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                    title={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4 text-rose-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-[#D9FF00]" />
                    )}
                  </button>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-[#D9FF00] hidden sm:block"
                  />
                </div>

                {/* Fullscreen Button */}
                <button
                  onClick={handleToggleFullscreen}
                  className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
                >
                  {isFullscreen ? (
                    <Minimize className="w-4 h-4" />
                  ) : (
                    <Maximize className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
