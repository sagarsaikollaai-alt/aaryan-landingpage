export interface CurriculumCard {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  bullets: string[];
  softwareText: string;
  badge: string;
  isFeatured?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  popular?: boolean;
  popularBadge?: string;
  bestFor?: string;
  tagline: string;
  priceINR: string;
  originalPriceINR?: string;
  priceUSD: string;
  originalPriceUSD?: string;
  gstNote?: string;
  features?: string[];
  includes?: string[];
  exclusiveBonuses?: string[];
  ctaText: string;
}

export interface StudentTestimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  story: string;
  tag: 'Freelancing' | 'Creators' | 'YouTube' | 'AI Editing' | 'Remote Work' | 'Course Review';
}

export interface StudentVideo {
  id: string;
  youtubeId?: string;
  youtubeUrl?: string;
  studentName: string;
  studentRole: string;
  quote: string;
  thumbnail: string;
  videoUrl?: string;
  duration: string;
  achievement: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface SocialProofCard {
  id: string;
  channelName: string;
  subscribers: string;
  avatar: string;
  type: 'YouTube' | 'Instagram';
  accentColor: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  videoUrl?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  thumbnail: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  totalLessons: number;
  completedLessons: number;
  lastAccessed: string;
  category: string;
  instructor: string;
  level: string;
  duration: string;
  purchased: boolean;
  modules?: CourseModule[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  tier: string;
  enrolledAt: string;
  purchasedCourseIds: string[];
}

