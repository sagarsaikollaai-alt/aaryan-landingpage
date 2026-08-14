import React, { useState } from 'react';
import { Course, Lesson } from '../types';
import { X, Play, CheckCircle2, Circle, Clock, Download, Award, ChevronDown, Sparkles, BookOpen, FileText, ExternalLink } from 'lucide-react';

interface CoursePlayerModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateProgress?: (courseId: string, updatedProgress: number) => void;
}

export const CoursePlayerModal: React.FC<CoursePlayerModalProps> = ({
  course,
  isOpen,
  onClose,
  onUpdateProgress,
}) => {
  if (!isOpen || !course) return null;

  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(
    course.modules && course.modules[0]?.lessons[0] ? course.modules[0].lessons[0] : null
  );

  // Track completed lesson IDs locally for instant feedback
  const [completedLessonIds, setCompletedLessonIds] = useState<Set<string>>(() => {
    const set = new Set<string>();
    course.modules?.forEach((m) => {
      m.lessons.forEach((l) => {
        if (l.completed) set.add(l.id);
      });
    });
    return set;
  });

  const toggleLessonCompletion = (lessonId: string) => {
    const next = new Set(completedLessonIds);
    if (next.has(lessonId)) {
      next.delete(lessonId);
    } else {
      next.add(lessonId);
    }
    setCompletedLessonIds(next);

    // Calculate updated progress
    let total = 0;
    course.modules?.forEach((m) => {
      total += m.lessons.length;
    });
    if (total > 0 && onUpdateProgress) {
      const updatedPercent = Math.round((next.size / total) * 100);
      onUpdateProgress(course.id, updatedPercent);
    }
  };

  const totalLessonsCount = course.modules?.reduce((acc, m) => acc + m.lessons.length, 0) || course.totalLessons || 1;
  const currentProgress = Math.round((completedLessonIds.size / totalLessonsCount) * 100);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 bg-black/90 backdrop-blur-xl animate-in fade-in">
      <div className="relative w-full max-w-6xl h-[92vh] bg-[#0A0A0E] rounded-[24px] border border-white/[0.1] overflow-hidden shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="px-5 py-4 bg-[#0D0D12] border-b border-white/[0.08] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D9FF00] text-black flex items-center justify-center font-bold text-xs shadow-md">
              AM
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-[#D9FF00]/10 text-[#D9FF00] border border-[#D9FF00]/30 font-mono">
                  {course.category}
                </span>
                <span className="text-xs text-zinc-400 font-medium hidden sm:inline">
                  • Instructor: {course.instructor}
                </span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-white font-heading truncate max-w-md sm:max-w-xl mt-0.5">
                {course.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Open in external tab button */}
            <a
              href={`https://course.aaryanmedia.com/courses/${course.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full accent-btn text-[11px] font-bold uppercase tracking-wider cursor-pointer shadow-md"
            >
              <span>Start Learning</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {/* Progress indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08]">
              <span className="text-xs font-semibold text-zinc-300">Progress:</span>
              <span className="text-xs font-bold text-[#D9FF00] font-mono">{currentProgress}%</span>
              <div className="w-20 h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#D9FF00] transition-all duration-300"
                  style={{ width: `${currentProgress}%` }}
                />
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-white/[0.08]"
              aria-label="Close course player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Workspace Body */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* Left Column: Main Video Player & Lesson Details */}
          <div className="lg:col-span-8 flex flex-col bg-[#070707] overflow-y-auto border-r border-white/[0.08] p-4 sm:p-6 space-y-4">
            
            {/* Video Canvas Container */}
            <div className="relative aspect-video w-full rounded-[20px] bg-black border border-white/[0.1] overflow-hidden shadow-2xl group flex items-center justify-center">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              
              {/* Play Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D9FF00] text-black flex items-center justify-center shadow-[0_0_40px_rgba(217,255,0,0.6)] cursor-pointer hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-black translate-x-0.5" />
                </div>
                <h3 className="text-base sm:text-xl font-extrabold text-white font-heading mt-4 drop-shadow-md">
                  {activeLesson?.title || course.title}
                </h3>
                <p className="text-xs text-zinc-300 mt-1 font-mono">
                  Lesson Duration: {activeLesson?.duration || '15 mins'} • HD 1080p
                </p>
              </div>

              {/* Status Badge */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md text-[#D9FF00] border border-[#D9FF00]/40 text-[11px] font-bold font-mono uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Cohort Live Session & Recording
                </span>
              </div>
            </div>

            {/* Active Lesson Actions & Meta */}
            <div className="p-4 sm:p-5 rounded-[18px] bg-[#0D0D12] border border-white/[0.08] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white font-heading">
                    {activeLesson?.title || 'Course Lesson'}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {course.subtitle}
                  </p>
                </div>

                <button
                  onClick={() => activeLesson && toggleLessonCompletion(activeLesson.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
                    activeLesson && completedLessonIds.has(activeLesson.id)
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'accent-btn shadow-lg'
                  }`}
                >
                  {activeLesson && completedLessonIds.has(activeLesson.id) ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>Completed</span>
                    </>
                  ) : (
                    <>
                      <Circle className="w-4 h-4" />
                      <span>Mark as Complete</span>
                    </>
                  )}
                </button>
              </div>

              {/* Course Resource Downloads */}
              <div className="pt-3 border-t border-white/[0.06] flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-zinc-400 uppercase tracking-wider text-[10px]">Lesson Assets:</span>
                <a
                  href="#download-assets"
                  onClick={(e) => { e.preventDefault(); alert('Downloading Lesson Project File & LUT Presets...'); }}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/[0.08] text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-[#D9FF00]" />
                  <span>Download Project Assets (.zip)</span>
                </a>
                <a
                  href="#download-notes"
                  onClick={(e) => { e.preventDefault(); alert('Downloading Cheat Sheet & Shortcuts Guide...'); }}
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/10 border border-white/[0.08] text-zinc-300 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5 text-[#D9FF00]" />
                  <span>Class Cheat Sheet (PDF)</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Curriculum Outline */}
          <div className="lg:col-span-4 flex flex-col bg-[#0A0A0E] overflow-y-auto p-4 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#D9FF00]" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-heading">
                  Course Modules
                </h3>
              </div>
              <span className="text-xs text-zinc-400 font-mono">
                {completedLessonIds.size} / {totalLessonsCount} Lessons
              </span>
            </div>

            {/* Modules Accordion */}
            <div className="space-y-3">
              {course.modules?.map((module, mIdx) => {
                const isExpanded = activeModuleIndex === mIdx;
                const moduleCompletedCount = module.lessons.filter(l => completedLessonIds.has(l.id)).length;

                return (
                  <div
                    key={module.id}
                    className="rounded-[16px] bg-[#121218] border border-white/[0.08] overflow-hidden transition-all"
                  >
                    {/* Module Header Button */}
                    <button
                      onClick={() => setActiveModuleIndex(isExpanded ? -1 : mIdx)}
                      className="w-full p-3.5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
                    >
                      <div>
                        <p className="text-[10px] font-bold text-[#D9FF00] uppercase font-mono tracking-wider">
                          Module 0{mIdx + 1}
                        </p>
                        <h4 className="text-xs font-bold text-white mt-0.5 leading-snug">
                          {module.title}
                        </h4>
                        <p className="text-[10px] text-zinc-400 mt-1 font-mono">
                          {moduleCompletedCount} / {module.lessons.length} completed
                        </p>
                      </div>
                      <ChevronDown className={`w-4 h-4 text-zinc-400 transition-transform ${isExpanded ? 'rotate-180 text-[#D9FF00]' : ''}`} />
                    </button>

                    {/* Lessons List */}
                    {isExpanded && (
                      <div className="p-2 pt-0 space-y-1 bg-black/40 border-t border-white/[0.06]">
                        {module.lessons.map((lesson) => {
                          const isDone = completedLessonIds.has(lesson.id);
                          const isActive = activeLesson?.id === lesson.id;

                          return (
                            <button
                              key={lesson.id}
                              onClick={() => setActiveLesson(lesson)}
                              className={`w-full p-2.5 rounded-[12px] flex items-center justify-between text-left transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-[#D9FF00]/15 border border-[#D9FF00]/40 text-white'
                                  : 'hover:bg-white/[0.04] text-zinc-300'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleLessonCompletion(lesson.id);
                                  }}
                                  className="shrink-0 text-zinc-400 hover:text-[#D9FF00] transition-colors"
                                >
                                  {isDone ? (
                                    <CheckCircle2 className="w-4 h-4 text-[#D9FF00]" />
                                  ) : (
                                    <Circle className="w-4 h-4 text-zinc-500" />
                                  )}
                                </button>
                                <span className={`text-xs font-medium truncate ${isDone ? 'line-through text-zinc-400' : ''}`}>
                                  {lesson.title}
                                </span>
                              </div>
                              <span className="text-[10px] text-zinc-400 font-mono shrink-0 ml-2">
                                {lesson.duration}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Completion Certificate Banner */}
            {currentProgress === 100 && (
              <div className="p-4 rounded-[18px] bg-gradient-to-r from-[#D9FF00]/20 to-emerald-500/10 border border-[#D9FF00]/40 text-center space-y-2 mt-4">
                <Award className="w-8 h-8 text-[#D9FF00] mx-auto animate-bounce" />
                <h4 className="text-sm font-extrabold text-white font-heading">
                  Congratulations! Course Completed 🎉
                </h4>
                <p className="text-xs text-zinc-300">
                  You have completed 100% of the lessons. Download your verified certificate below.
                </p>
                <button
                  onClick={() => alert('Generating your official Aaryan Media Course Certificate PDF...')}
                  className="w-full accent-btn py-2.5 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer shadow-lg"
                >
                  Download Certificate
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
};
