import {
  CurriculumCard,
  PricingPlan,
  StudentTestimonial,
  StudentVideo,
  FaqItem,
  SocialProofCard
} from '../types';

export const SOCIAL_PROOF_CARDS: SocialProofCard[] = [
  {
    id: '1',
    channelName: 'QUANTUM PROJECT',
    subscribers: '501K Subscribers',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    type: 'YouTube',
    accentColor: '#FF0000'
  },
  {
    id: '2',
    channelName: 'INDIAN VIDEO SCHOOL',
    subscribers: '65.9K Followers',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    type: 'Instagram',
    accentColor: '#E1306C'
  },
  {
    id: '3',
    channelName: 'THARUN NAIK',
    subscribers: '2.34K Followers',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    type: 'Instagram',
    accentColor: '#833AB4'
  },
  {
    id: '4',
    channelName: 'AARYAN MEDIA',
    subscribers: '846K Subscribers',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    type: 'YouTube',
    accentColor: '#CCFF00'
  }
];

export const CURRICULUM_CARDS: CurriculumCard[] = [
  {
    id: 'card-1',
    number: '1',
    title: 'Professional Video Editing',
    subtitle: 'Learn the complete editing workflow used by professional creators.',
    description: 'Learn the complete editing workflow used by professional creators.',
    bullets: [
      'Premiere Pro from Beginner to Advanced',
      'Timeline Editing & Workflow',
      'Cinematic Storytelling',
      'Colour Correction',
      'Audio Cleanup & Sound Design',
      'Export Settings for Every Platform'
    ],
    softwareText: 'Premiere Pro',
    badge: '100% Practical'
  },
  {
    id: 'card-2',
    number: '2',
    title: 'Content Creation & Social Growth',
    subtitle: 'Create videos that capture attention and perform across social media.',
    description: 'Create videos that capture attention and perform across social media.',
    bullets: [
      'Short-form Video Editing',
      'YouTube Video Editing',
      'Hook & Retention Techniques',
      'Thumbnail Strategy',
      'Content Planning',
      'Social Media SEO'
    ],
    softwareText: 'Premiere Pro + AI',
    badge: 'Creator Focused'
  },
  {
    id: 'card-3',
    number: '3',
    title: 'Freelancing Blueprint',
    subtitle: 'Turn your editing skills into a reliable income through freelancing.',
    description: 'Turn your editing skills into a reliable income through freelancing.',
    bullets: [
      'Build a Professional Portfolio',
      'Find High-Paying Clients',
      'Pricing & Negotiation',
      'Client Communication',
      'Deliver Projects Professionally',
      'Scale Your Freelance Income'
    ],
    softwareText: 'AI Tools + Premiere Pro',
    badge: 'Income Ready'
  },
  {
    id: 'card-4',
    number: '4',
    title: 'AI Video Generation',
    subtitle: 'Learn modern AI workflows that make content creation faster and smarter.',
    description: 'Learn modern AI workflows that make content creation faster and smarter.',
    bullets: [
      'ChatGPT for Content Creation',
      'Claude Prompting',
      'Google Gemini',
      'Google Flow',
      'ElevenLabs Voice Generation',
      'Veo AI Workflows',
      'AI Image & Avatar Creation',
      'AI Productivity Systems'
    ],
    softwareText: 'ChatGPT • Claude • Gemini • Veo',
    badge: 'Future Ready'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'video_editing',
    name: 'Premiere Pro Complete Course',
    tagline: 'Learn professional video editing from beginner to advanced.',
    priceINR: '₹4,999',
    originalPriceINR: '₹10,000',
    priceUSD: '$69',
    originalPriceUSD: '$139',
    gstNote: '+ GST',
    includes: [
      'Premiere Pro Complete Course',
      'Cinematic Editing',
      'Colour Correction & Colour Grading',
      'Sound Design',
      'Motion Graphics Basics',
      'YouTube Editing',
      'Reels & Shorts Editing',
      'AI-powered Editing Workflow',
      'SEO for YouTube & Social Media',
      'Export Settings',
      'Portfolio Projects'
    ],
    bestFor: 'Beginners • Editors • YouTubers • Freelancers',
    ctaText: 'START LEARNING'
  },
  {
    id: 'ai_mastery',
    name: 'AI Video Generation',
    tagline: 'Master the latest AI tools to create content 10x faster.',
    priceINR: '₹2,999',
    originalPriceINR: '₹6,000',
    priceUSD: '$39',
    originalPriceUSD: '$79',
    gstNote: '+ GST',
    includes: [
      'ChatGPT Mastery',
      'Claude Prompting',
      'Google Gemini',
      'Google Flow',
      'ElevenLabs AI Voice',
      'Veo Lite, Quality & Omni',
      'AI Avatar Creation',
      'AI Story & Image Generation',
      'AI Workflow Automation',
      'Prompt Library'
    ],
    bestFor: 'Content Creators • Students • Freelancers • Business Owners',
    ctaText: 'START LEARNING'
  },
  {
    id: 'bundle',
    name: 'Complete Creator Bundle',
    popular: true,
    popularBadge: '🔥 Best Value',
    tagline: 'Everything in Premiere Pro Complete Course + AI Video Generation.',
    priceINR: '₹5,999',
    originalPriceINR: '₹12,000',
    priceUSD: '$89',
    originalPriceUSD: '$179',
    gstNote: '+ GST',
    includes: [
      'Everything in Premiere Pro Complete Course',
      'Everything in AI Video Generation'
    ],
    exclusiveBonuses: [
      'Freelancing Blueprint',
      'Client Acquisition System',
      'Agency Building Roadmap',
      'Personal Branding',
      'Portfolio Templates',
      'Lifetime Community Access',
      'Future Course Updates',
      'Completion Certificate'
    ],
    bestFor: 'Anyone who wants to become a complete creator and build a profitable career using AI and video editing.',
    ctaText: 'START LEARNING'
  }
];

export interface PlacementStudent {
  id: string;
  name: string;
  role: string;
  company: string;
  companyTag: string;
  income: string;
  photo: string;
}

export const PLACEMENTS_DATA: PlacementStudent[] = [
  {
    id: 'p1',
    name: 'Rahul Kumar',
    role: 'Video Editor',
    company: 'GrowthSchool',
    companyTag: 'EdTech Leader',
    income: '₹55,000/mo',
    photo: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p2',
    name: 'Sai Kiran',
    role: 'Short-form Editor',
    company: 'Monk Entertainment',
    companyTag: 'Media Agency',
    income: '₹65,000/mo',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p3',
    name: 'Akhil Reddy',
    role: 'YouTube Editor',
    company: '1M+ Creator',
    companyTag: 'US Creator Studio',
    income: '$1,200/mo',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p4',
    name: 'Pavan Teja',
    role: 'Creative Editor',
    company: 'Agency',
    companyTag: 'Global Agency',
    income: '₹70,000/mo',
    photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p5',
    name: 'Nikhil',
    role: 'Motion Designer',
    company: 'Startup',
    companyTag: 'Fintech Startup',
    income: '₹80,000/mo',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p6',
    name: 'Ananya Patel',
    role: 'Docu-style Lead',
    company: 'Creator Studio',
    companyTag: '1.2M Subscriber Creator',
    income: '₹1,20,000/mo',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p7',
    name: 'Deepak Divakar',
    role: 'Lead Video Editor',
    company: 'Unacademy',
    companyTag: 'EdTech Giant',
    income: '₹75,000/mo',
    photo: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=250&q=80'
  },
  {
    id: 'p8',
    name: 'Rohan Sharma',
    role: 'Retainer Editor',
    company: 'YAAS Media',
    companyTag: 'US Brand Retainer',
    income: '$2,800/mo',
    photo: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=250&q=80'
  }
];

export const HIRING_COMPANIES = [
  { name: 'Google', logoText: 'Google' },
  { name: 'YAAS Media', logoText: 'YAAS' },
  { name: 'Swish', logoText: 'swish' },
  { name: '100xEngineers', logoText: '100xEngineers' },
  { name: 'Unacademy', logoText: 'unacademy' },
  { name: 'GrowthSchool', logoText: 'growthschool' },
  { name: 'Munchable', logoText: 'munchable' },
  { name: 'AD20', logoText: 'AD20' },
  { name: 'Aakash', logoText: 'AAKASH' },
  { name: 'Koko', logoText: 'KOKO' }
];

export const STUDENT_VIDEOS: StudentVideo[] = [
  {
    id: 'v1',
    youtubeId: 'vyWvpnseRuo',
    youtubeUrl: 'https://www.youtube.com/shorts/vyWvpnseRuo',
    studentName: 'Student Video Review',
    studentRole: 'Verified Student',
    quote: 'Watch real video review and editing transformation feedback.',
    thumbnail: 'https://img.youtube.com/vi/vyWvpnseRuo/hqdefault.jpg',
    duration: 'SHORTS',
    achievement: 'Review'
  },
  {
    id: 'v2',
    youtubeId: '9TzI02t5Rj0',
    youtubeUrl: 'https://www.youtube.com/shorts/9TzI02t5Rj0',
    studentName: 'Student Video Review',
    studentRole: 'Verified Student',
    quote: 'Watch student review on Premiere Pro & AI video editing course.',
    thumbnail: 'https://img.youtube.com/vi/9TzI02t5Rj0/hqdefault.jpg',
    duration: 'SHORTS',
    achievement: 'Review'
  },
  {
    id: 'v3',
    youtubeId: 'YUK-t147YIw',
    youtubeUrl: 'https://www.youtube.com/shorts/YUK-t147YIw',
    studentName: 'Student Video Review',
    studentRole: 'Verified Student',
    quote: 'Student breakdown on course quality and career growth.',
    thumbnail: 'https://img.youtube.com/vi/YUK-t147YIw/hqdefault.jpg',
    duration: 'SHORTS',
    achievement: 'Review'
  },
  {
    id: 'v4',
    youtubeId: 'hZKPkGJVUos',
    youtubeUrl: 'https://www.youtube.com/shorts/hZKPkGJVUos',
    studentName: 'Student Video Review',
    studentRole: 'Verified Student',
    quote: 'Review from our video editing cohort student.',
    thumbnail: 'https://img.youtube.com/vi/hZKPkGJVUos/hqdefault.jpg',
    duration: 'SHORTS',
    achievement: 'Review'
  }
];

export const STUDENT_TESTIMONIALS: StudentTestimonial[] = [
  {
    id: 't1',
    name: 'Sai Kiran',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "The videos are short and easy to follow. I usually watch one module every night after college."
  },
  {
    id: 't2',
    name: 'Akhil',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I liked that I could learn whenever I had free time. The explanations are very simple."
  },
  {
    id: 't3',
    name: 'Teja',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I finally understood Premiere Pro without getting confused by all the complicated menus."
  },
  {
    id: 't4',
    name: 'Charan',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "The AI lessons were my favourite part. Saved me so much time when working on video captions."
  },
  {
    id: 't5',
    name: 'Harsha',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I keep coming back to some lessons whenever I forget a keyboard shortcut or effect setup."
  },
  {
    id: 't6',
    name: 'Karthik',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "The course is well organised. Everything is structured in the right logical order."
  },
  {
    id: 't7',
    name: 'Nikhil',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I didn't have to waste hours searching through ten different confusing YouTube tutorials."
  },
  {
    id: 't8',
    name: 'Vamsi',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I really enjoyed the practical editing exercises. They made my timeline organization so much cleaner."
  },
  {
    id: 't9',
    name: 'Sandeep',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "Learning at my own pace made it way less stressful. I finished all modules in two weeks."
  },
  {
    id: 't10',
    name: 'Chaitanya',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "Clear Telugu explanations for complex editing tools. Very easy to follow along."
  },
  {
    id: 't11',
    name: 'Pavan',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "No fluff or long unnecessary talk. Straight to the point practical editing techniques."
  },
  {
    id: 't12',
    name: 'Rohith',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "The sound design and audio keyframing lessons completely changed how my videos sound."
  },
  {
    id: 't13',
    name: 'Naveen',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I can edit twice as fast now after practicing the keyboard shortcut workflows shown in the course."
  },
  {
    id: 't14',
    name: 'Mahesh',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "Loved the ChatGPT script structuring module. Made planning short-form reels much smoother."
  },
  {
    id: 't15',
    name: 'Keerthana',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "Good video quality and very clear audio. The step-by-step approach made editing fun."
  },
  {
    id: 't16',
    name: 'Sravani',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "I was a complete beginner. Starting with basic cuts and building up to color grading was super smooth."
  },
  {
    id: 't17',
    name: 'Anusha',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "Having lifetime access is great because I can rewatch any module whenever I need a refresher."
  },
  {
    id: 't18',
    name: 'Deepika',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "The speed ramps and keyframe animation lessons helped me make much smoother video transitions."
  },
  {
    id: 't19',
    name: 'Lahari',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "Very practical course. All the project files were easy to download and practice with."
  },
  {
    id: 't20',
    name: 'Ajay',
    role: 'Student',
    avatar: '',
    tag: 'Course Review',
    story: "The color correction module explained Lumetri scopes in a very simple, understandable way."
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is this course suitable for complete beginners?',
    answer: "Yes. You don't need any editing or AI experience. The course starts from the basics and gradually moves to advanced workflows using Premiere Pro and AI tools.",
    category: 'General'
  },
  {
    question: 'Is this a live course or a pre-recorded course?',
    answer: 'This is a 100% self-paced pre-recorded course. You can start anytime and learn whenever it fits your schedule.',
    category: 'General'
  },
  {
    question: 'How long will I have access to the course?',
    answer: "You'll get lifetime access, so you can revisit the lessons anytime and learn at your own pace.",
    category: 'Access'
  },
  {
    question: 'Which software will I learn?',
    answer: "You'll primarily learn Adobe Premiere Pro along with modern AI tools like ChatGPT, Claude, Gemini, Google Flow, ElevenLabs and Veo.",
    category: 'Curriculum'
  },
  {
    question: 'Do I need a powerful laptop or PC?',
    answer: "No. A basic laptop that can run Premiere Pro smoothly is enough to get started. You'll also receive recommendations for the best settings and workflow.",
    category: 'General'
  },
  {
    question: 'Will I get future course updates?',
    answer: "Yes. Whenever new lessons or AI workflows are added, you'll receive access without paying again.",
    category: 'Access'
  },
  {
    question: 'Can I learn only the AI course or only Video Editing?',
    answer: 'Yes. You can enrol in AI Creator Mastery, Video Editing Mastery, or choose the Creator Pro Bundle if you want everything.',
    category: 'Curriculum'
  },
  {
    question: 'Will this help me start freelancing?',
    answer: "Yes. Besides editing skills, you'll also learn practical workflows that help you build a portfolio and prepare for freelance projects.",
    category: 'Outcome'
  },
  {
    question: 'What if I get stuck while learning?',
    answer: 'The course is structured step by step, making it easy to follow. If you face any technical issues accessing the course, our support team will help you.',
    category: 'Support'
  },
  {
    question: 'Can I watch the course on my phone?',
    answer: 'Yes. The course works on mobile, tablet and desktop, so you can continue learning from any device.',
    category: 'Access'
  },
  {
    question: 'Is there any certificate after completing the course?',
    answer: "Yes. You'll receive a completion certificate after finishing the course.",
    category: 'Outcome'
  },
  {
    question: 'How many hours of content are included?',
    answer: 'The course contains hours of practical lessons covering Premiere Pro, AI tools, editing workflows, content creation and more, with new lessons added over time.',
    category: 'Curriculum'
  },
  {
    question: 'Do I need to buy paid AI tools?',
    answer: 'No. Many lessons use free versions where possible. If a paid tool offers better features, it will be clearly mentioned along with free alternatives.',
    category: 'General'
  },
  {
    question: 'Is this a one-time payment?',
    answer: 'Yes. Pay once and get lifetime access to your selected course.',
    category: 'Payment'
  }
];
