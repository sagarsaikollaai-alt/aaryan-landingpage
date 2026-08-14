import React, { useState, useEffect } from 'react';
import { Course, User } from '../types';
import { CoursePlayerModal } from './CoursePlayerModal';
import {
  BookOpen,
  Search,
  CheckCircle2,
  Play,
  Sparkles,
  Lock,
  ArrowRight,
  RefreshCw,
  LogOut,
  User as UserIcon,
  ShieldAlert,
  GraduationCap,
  Clock,
  Video,
  ChevronRight,
  Flame,
  ExternalLink
} from 'lucide-react';

interface CoursesPageProps {
  onBackToHome: () => void;
  onOpenEnrollment: (planId?: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ onBackToHome, onOpenEnrollment }) => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState<boolean>(false);

  // Filters & Search
  const [activeTab, setActiveTab] = useState<'purchased' | 'all' | 'in_progress' | 'completed'>('purchased');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Course player modal state
  const [selectedCourseForPlayer, setSelectedCourseForPlayer] = useState<Course | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState<boolean>(false);

  // Quick Auth State
  const [authToken, setAuthToken] = useState<string | null>(() => localStorage.getItem('am_token') || 'demo_token_123');
  const [loginEmail, setLoginEmail] = useState<string>('');

  const fetchCourses = async (tokenToUse?: string | null) => {
    setLoading(true);
    setError(null);
    setUnauthorized(false);

    try {
      const currentToken = tokenToUse !== undefined ? tokenToUse : authToken;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (currentToken) {
        headers['Authorization'] = `Bearer ${currentToken}`;
      }

      const res = await fetch('/api/courses', { headers });

      if (res.status === 401) {
        setUnauthorized(true);
        setLoading(false);
        return;
      }

      if (!res.ok) {
        throw new Error(`Server returned status ${res.status}`);
      }

      const data = await res.json();

      if (data.success) {
        setCourses(data.courses || []);
        setUser(data.user || null);
        if (!data.user && !data.authenticated) {
          // If unauthenticated by server logic, default active tab to 'all'
          setActiveTab('all');
        }
      } else {
        throw new Error(data.error || 'Failed to load course data');
      }
    } catch (err: any) {
      console.error('Error fetching courses:', err);
      setError(err.message || 'Network error fetching course data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses(authToken);
  }, [authToken]);

  const handleDemoLogin = async (emailToUse?: string) => {
    try {
      setLoading(true);
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailToUse || 'alex.morgan@aaryanmedia.com' })
      });
      const data = await res.json();
      if (data.success && data.token) {
        localStorage.setItem('am_token', data.token);
        setAuthToken(data.token);
        setUser(data.user);
        setUnauthorized(false);
        setActiveTab('purchased');
        fetchCourses(data.token);
      }
    } catch (err) {
      alert('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('am_token');
    setAuthToken(null);
    setUser(null);
    setActiveTab('all');
    fetchCourses(null);
  };

  const handleUpdateProgress = (courseId: string, updatedProgress: number) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              progress: updatedProgress,
              completedModules: Math.round((updatedProgress / 100) * c.totalModules),
              completedLessons: Math.round((updatedProgress / 100) * c.totalLessons)
            }
          : c
      )
    );
  };

  // Filtered course calculations
  const filteredCourses = courses.filter((course) => {
    // Search query check
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'purchased') {
      return course.purchased;
    }
    if (activeTab === 'in_progress') {
      return course.purchased && course.progress > 0 && course.progress < 100;
    }
    if (activeTab === 'completed') {
      return course.purchased && course.progress === 100;
    }
    return true; // 'all' tab
  });

  const purchasedCourses = courses.filter((c) => c.purchased);

  return (
    <div className="min-h-screen bg-[#070707] text-white font-sans bg-grid-pattern relative pb-16">
      
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#070707]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          
          {/* Left Logo & Back Link */}
          <div className="flex items-center gap-3 sm:gap-6">
            <button
              onClick={onBackToHome}
              className="flex items-center gap-2 group cursor-pointer text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              <div className="w-8 h-8 rounded-lg bg-[#D9FF00] flex items-center justify-center text-black font-bold shadow-md group-hover:scale-105 transition-transform">
                <Video className="w-4 h-4 fill-black" />
              </div>
              <div className="text-left hidden sm:block">
                <span className="font-heading font-extrabold text-sm text-white block leading-none">
                  Aaryan Media
                </span>
                <span className="text-[10px] text-zinc-400 block mt-0.5">
                  ← Back to Cohort Landing
                </span>
              </div>
            </button>

            <span className="h-5 w-[1px] bg-white/10 hidden sm:block" />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
              <GraduationCap className="w-3.5 h-3.5 text-[#D9FF00]" />
              <span className="text-xs font-bold text-zinc-200">Student Dashboard</span>
            </div>
          </div>

          {/* Right User Bar */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="hidden md:flex flex-col text-right">
                  <span className="text-xs font-bold text-white leading-none">{user.name}</span>
                  <span className="text-[10px] text-[#D9FF00] font-mono mt-0.5">{user.tier}</span>
                </div>
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-9 h-9 rounded-full border border-[#D9FF00]/60 object-cover shadow-lg"
                />
                <button
                  onClick={handleSignOut}
                  title="Sign Out"
                  className="p-2 rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer border border-white/[0.08]"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleDemoLogin('alex.morgan@aaryanmedia.com')}
                className="accent-btn px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-lg"
              >
                <UserIcon className="w-3.5 h-3.5" />
                <span>Demo Login</span>
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
        
        {/* Banner Section */}
        <div className="relative rounded-[24px] bg-gradient-to-r from-[#121218] via-[#121218] to-[#1A1A24] border border-white/[0.08] p-6 sm:p-10 mb-8 sm:mb-10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D9FF00]/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D9FF00]/10 border border-[#D9FF00]/30 text-[#D9FF00] text-[11px] font-bold font-mono uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Personalized Learning Hub</span>
            </div>
            
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-heading tracking-tight leading-tight">
              {user ? `Welcome back, ${user.name}!` : 'Video Editing & AI Mastery Cohorts'}
            </h1>
            
            <p className="text-xs sm:text-base text-[#B8BBC5] mt-2 leading-relaxed font-normal">
              Access your enrolled video editing modules, 10x AI workflows, Premiere Pro assets, and cohort recordings anytime.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-5 text-xs text-zinc-300 font-medium">
              <span className="flex items-center gap-1.5 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.08]">
                <BookOpen className="w-3.5 h-3.5 text-[#D9FF00]" />
                {purchasedCourses.length} Enrolled Cohorts
              </span>
              <span className="flex items-center gap-1.5 bg-white/[0.04] px-3 py-1.5 rounded-lg border border-white/[0.08]">
                <Clock className="w-3.5 h-3.5 text-[#D9FF00]" />
                Lifetime Access Included
              </span>
            </div>
          </div>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          
          {/* Tabs */}
          <div className="flex items-center gap-1.5 bg-[#0D0D12] p-1.5 rounded-full border border-white/[0.08] overflow-x-auto no-scrollbar">
            <button
              onClick={() => setActiveTab('purchased')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'purchased'
                  ? 'bg-[#D9FF00] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>My Enrolled Courses</span>
              {purchasedCourses.length > 0 && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${activeTab === 'purchased' ? 'bg-black/20 text-black' : 'bg-white/10 text-white'}`}>
                  {purchasedCourses.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'all'
                  ? 'bg-[#D9FF00] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              All Available Courses
            </button>

            <button
              onClick={() => setActiveTab('in_progress')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'in_progress'
                  ? 'bg-[#D9FF00] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              In Progress
            </button>

            <button
              onClick={() => setActiveTab('completed')}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'completed'
                  ? 'bg-[#D9FF00] text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Completed
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search courses, modules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0D0D12] border border-white/[0.08] rounded-full pl-10 pr-4 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#D9FF00] transition-colors"
            />
          </div>

        </div>

        {/* LOADING STATE */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-[20px] bg-[#121218] border border-white/[0.08] p-5 space-y-4 animate-pulse"
              >
                <div className="aspect-video w-full rounded-[14px] bg-white/[0.04]" />
                <div className="h-4 w-3/4 bg-white/[0.06] rounded-md" />
                <div className="h-3 w-1/2 bg-white/[0.04] rounded-md" />
                <div className="h-2 w-full bg-white/[0.04] rounded-full mt-4" />
                <div className="h-10 w-full bg-white/[0.06] rounded-full mt-4" />
              </div>
            ))}
          </div>
        )}

        {/* ERROR STATE */}
        {!loading && error && (
          <div className="p-8 rounded-[24px] bg-[#121218] border border-red-500/30 text-center space-y-4 max-w-xl mx-auto my-10">
            <ShieldAlert className="w-12 h-12 text-red-400 mx-auto" />
            <h3 className="text-lg font-bold text-white font-heading">Failed to Load Courses</h3>
            <p className="text-xs text-zinc-400 leading-relaxed font-normal">{error}</p>
            <button
              onClick={() => fetchCourses()}
              className="accent-btn px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retry Fetching</span>
            </button>
          </div>
        )}

        {/* UNAUTHORIZED STATE / GUARD */}
        {!loading && unauthorized && (
          <div className="p-8 sm:p-12 rounded-[24px] bg-[#0D0D12] border border-[#D9FF00]/30 text-center space-y-6 max-w-xl mx-auto my-10 shadow-2xl">
            <div className="w-16 h-16 rounded-full bg-[#D9FF00]/10 text-[#D9FF00] flex items-center justify-center mx-auto border border-[#D9FF00]/30">
              <Lock className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-extrabold text-white font-heading">
                Authentication Required
              </h3>
              <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
                Please log in to view your enrolled courses and active learning progress.
              </p>
            </div>

            <div className="p-4 rounded-[16px] bg-white/[0.02] border border-white/[0.08] space-y-3 text-left">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-[#121218] border border-white/[0.08] rounded-[12px] p-3 text-xs text-white focus:outline-none focus:border-[#D9FF00]"
              />
              <button
                onClick={() => handleDemoLogin(loginEmail)}
                className="w-full accent-btn py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <span>Sign In & Access Courses</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-2">
              <button
                onClick={() => handleDemoLogin('alex.morgan@aaryanmedia.com')}
                className="text-xs text-[#D9FF00] hover:underline font-semibold cursor-pointer"
              >
                ⚡ Use 1-Click Demo Account (Alex Morgan)
              </button>
            </div>
          </div>
        )}

        {/* MAIN COURSES GRID / CONTENT */}
        {!loading && !error && !unauthorized && (
          <>
            {filteredCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => {
                  return (
                    <div
                      key={course.id}
                      className="group relative rounded-[20px] bg-[#121218]/90 border border-white/[0.08] hover:border-[#D9FF00]/40 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-[0_10px_30px_rgba(217,255,0,0.15)] hover:-translate-y-1 glass-card"
                    >
                      <div>
                        {/* Course Thumbnail */}
                        <div className="relative aspect-video w-full overflow-hidden bg-black">
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#121218] via-transparent to-black/40" />

                          {/* Category Badge Top Left */}
                          <div className="absolute top-3 left-3">
                            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-black/80 backdrop-blur-md text-[#D9FF00] border border-[#D9FF00]/30 font-mono">
                              {course.category}
                            </span>
                          </div>

                          {/* Purchased Indicator Top Right */}
                          <div className="absolute top-3 right-3">
                            {course.purchased ? (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 backdrop-blur-md flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3" />
                                Enrolled
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-white/10 text-zinc-300 border border-white/20 backdrop-blur-md">
                                Available Cohort
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Course Body */}
                        <div className="p-5 space-y-3">
                          <h3 className="text-base sm:text-lg font-extrabold text-white font-heading leading-snug group-hover:text-[#D9FF00] transition-colors">
                            {course.title}
                          </h3>

                          <p className="text-xs text-[#B8BBC5] leading-relaxed line-clamp-2 font-normal">
                            {course.subtitle}
                          </p>

                          {/* Instructor & Meta */}
                          <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-zinc-400 font-medium">
                            <span>Instructor: <strong className="text-zinc-200">{course.instructor}</strong></span>
                            <span>{course.duration}</span>
                          </div>

                          {/* Progress Bar for Purchased Courses */}
                          {course.purchased && (
                            <div className="pt-2 space-y-1.5">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-zinc-300">Progress</span>
                                <span className="font-bold text-[#D9FF00] font-mono">{course.progress}%</span>
                              </div>
                              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-[#D9FF00] to-emerald-400 transition-all duration-500"
                                  style={{ width: `${course.progress}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono pt-0.5">
                                <span>{course.completedModules} / {course.totalModules} Modules</span>
                                <span>Active: {course.lastAccessed}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Card Footer CTA */}
                      <div className="p-5 pt-0 space-y-2">
                        {course.purchased ? (
                          <>
                            <button
                              onClick={() => {
                                window.open(`https://course.aaryanmedia.com/courses/${course.id}`, '_blank', 'noopener,noreferrer');
                              }}
                              className="w-full accent-btn py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:scale-[1.01] transition-transform"
                            >
                              <Play className="w-3.5 h-3.5 fill-black" />
                              <span>Start Learning</span>
                              <ExternalLink className="w-3.5 h-3.5 text-black" />
                            </button>
                            <button
                              onClick={() => {
                                setSelectedCourseForPlayer(course);
                                setIsPlayerOpen(true);
                              }}
                              className="w-full py-1 text-[11px] font-semibold text-zinc-400 hover:text-white transition-colors cursor-pointer text-center"
                            >
                              View Modules & Video Player
                            </button>
                          </>
                        ) : (
                          <button
                            onClick={() => onOpenEnrollment('bundle')}
                            className="w-full secondary-luxury-btn py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer border border-white/[0.1] hover:border-[#D9FF00]/50"
                          >
                            <span>Enroll in Course</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#D9FF00]" />
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              /* ELEGANT EMPTY STATE */
              <div className="p-8 sm:p-14 rounded-[24px] bg-[#0D0D12] border border-white/[0.08] text-center space-y-5 max-w-xl mx-auto my-10 shadow-2xl">
                <div className="w-16 h-16 rounded-full bg-[#D9FF00]/10 text-[#D9FF00] flex items-center justify-center mx-auto border border-[#D9FF00]/30 shadow-[0_0_30px_rgba(217,255,0,0.2)]">
                  <BookOpen className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-white font-heading">
                    {activeTab === 'purchased' ? 'No Enrolled Cohorts Found' : 'No Courses Match Search'}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 max-w-md mx-auto leading-relaxed font-normal">
                    {activeTab === 'purchased'
                      ? 'You have not enrolled in any video editing or AI mastery cohorts yet. Unlock instant access to live sessions and lifetime resources.'
                      : 'Try clearing your search terms or selecting a different tab filter above.'}
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  {activeTab === 'purchased' ? (
                    <>
                      <button
                        onClick={() => setActiveTab('all')}
                        className="w-full sm:w-auto accent-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                      >
                        <Flame className="w-4 h-4" />
                        <span>Browse Available Cohorts</span>
                      </button>
                      <button
                        onClick={onBackToHome}
                        className="w-full sm:w-auto secondary-luxury-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer"
                      >
                        View Landing Overview
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setActiveTab('all');
                      }}
                      className="accent-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider cursor-pointer shadow-lg"
                    >
                      Clear Search Filter
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}

      </main>

      {/* Interactive Video Course Player Modal */}
      <CoursePlayerModal
        course={selectedCourseForPlayer}
        isOpen={isPlayerOpen}
        onClose={() => setIsPlayerOpen(false)}
        onUpdateProgress={handleUpdateProgress}
      />

    </div>
  );
};
