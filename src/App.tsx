import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CareerWheelSection } from './components/CareerWheelSection';
import { CurriculumSection } from './components/CurriculumSection';
import { PricingSection } from './components/PricingSection';
import { CareerOpportunitiesSection } from './components/CareerOpportunitiesSection';
import { StudentVideoPlayerSection } from './components/StudentVideoPlayerSection';
import { SuccessStoriesSection } from './components/SuccessStoriesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { FooterSection } from './components/FooterSection';
import { EnrollmentModal } from './components/EnrollmentModal';
import { CoursesPage } from './components/CoursesPage';

export default function App() {
  const [currentView, setCurrentView] = useState<'landing' | 'courses'>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/courses') || path.startsWith('/dashboard')) {
        return 'courses';
      }
    }
    return 'landing';
  });

  const [isEnrollmentOpen, setIsEnrollmentOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string>('bundle');

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path.startsWith('/courses') || path.startsWith('/dashboard')) {
        setCurrentView('courses');
      } else {
        setCurrentView('landing');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigateToCourses = () => {
    window.location.href = 'https://course.aaryanmedia.com/';
  };

  const handleNavigateToLanding = () => {
    setCurrentView('landing');
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenEnrollment = (planId?: string) => {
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

  return (
    <div className="min-h-screen bg-[#070707] text-white selection:bg-[#D9FF00] selection:text-black relative font-sans bg-grid-pattern">
      
      {currentView === 'courses' ? (
        /* Dedicated Courses Page Component */
        <CoursesPage
          onBackToHome={handleNavigateToLanding}
          onOpenEnrollment={handleOpenEnrollment}
        />
      ) : (
        /* Cohort Landing Page */
        <>
          {/* Transparent Navigation */}
          <Navbar
            onOpenEnrollment={() => handleOpenEnrollment('bundle')}
            onNavigateToCourses={handleNavigateToCourses}
          />

          <main>
            {/* Section 1: Hero */}
            <HeroSection onOpenEnrollment={() => handleOpenEnrollment('bundle')} />

            {/* Section 2: Pricing Tiers ("Choose the Right Learning Path") */}
            <PricingSection onOpenEnrollment={handleOpenEnrollment} />

            {/* Section 3: Interactive 3D Career Wheel ("Learn. Create. Grow. Earn.") */}
            <CareerWheelSection onOpenEnrollment={handleOpenEnrollment} />

            {/* Section 4: Curriculum Roadmap ("What You'll Master") - Hidden on Mobile */}
            <div className="hidden md:block">
              <CurriculumSection onOpenEnrollment={handleOpenEnrollment} />
            </div>

            {/* Section 5: Career Opportunities ("Where Your Skills Can Take You") - Hidden on Mobile */}
            <div className="hidden md:block">
              <CareerOpportunitiesSection />
            </div>

            {/* Section 6: Student Testimonial Video Player */}
            <StudentVideoPlayerSection />

            {/* Section 7: Success Stories Masonry Grid */}
            <SuccessStoriesSection />

            {/* Section 8: FAQ Accordions */}
            <FaqSection />

            {/* Section 9: Final CTA */}
            <FinalCtaSection onOpenEnrollment={() => handleOpenEnrollment('bundle')} />
          </main>

          {/* Footer */}
          <FooterSection />
        </>
      )}

      {/* Interactive Checkout Modal */}
      <EnrollmentModal
        isOpen={isEnrollmentOpen}
        onClose={() => setIsEnrollmentOpen(false)}
        initialPlanId={selectedPlanId}
      />

    </div>
  );
}
