export type EcosystemLinkKey =
  | 'academy'
  | 'learning-academy'
  | 'entrepreneur-path'
  | 'sangini-udaan'
  | 'knowledge-hub'
  | 'herstory'
  | 'blog'
  | 'about'
  | 'member'
  | 'community'
  | 'course-spoken-english'
  | 'course-confidence'
  | 'course-freelancing'
  | 'course-canva'
  | 'course-content-creation';

export interface EcosystemCardItem {
  key: EcosystemLinkKey;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export const ECOSYSTEM_CARD_CATALOG: Record<EcosystemLinkKey, EcosystemCardItem> = {
  academy: {
    key: 'academy',
    eyebrow: '21 Certificate Courses',
    title: 'Explore Learning Academy',
    description:
      'Complete 21 self-paced certificate courses spanning Spoken English, Freelancing, Canva, all 6 Entrepreneur Path stages, and all 10 skill departments.',
    ctaLabel: 'Browse Academy Courses',
    href: '/courses',
  },
  'learning-academy': {
    key: 'learning-academy',
    eyebrow: '10 Course Tracks · 182 Lessons',
    title: 'Explore Full Academy Curriculum',
    description:
      'Follow structured department certificate courses across AI & Emerging Tech, Design, Career Readiness, Finance, Branding, and Real Brand Case Studies.',
    ctaLabel: 'Open Curriculum Tracks',
    href: '/learning-academy',
  },
  'entrepreneur-path': {
    key: 'entrepreneur-path',
    eyebrow: '6 Stages · 38 Topics',
    title: 'Explore Entrepreneur Path',
    description:
      'Follow 38 guided topics from discovering business ideas and financial literacy to branding, sales, and AI-powered startups.',
    ctaLabel: 'View 6-Stage Roadmap',
    href: '/entrepreneur-path',
  },
  'sangini-udaan': {
    key: 'sangini-udaan',
    eyebrow: 'Flagship Program',
    title: 'Discover Our Programmes',
    description:
      'Explore Sangini Udaan : EmpowerFly—our mentored 3-month learning cohort uniting tech, business, creativity, and soft skills.',
    ctaLabel: 'Explore Sangini Udaan',
    href: '/sangini-udaan',
  },
  'knowledge-hub': {
    key: 'knowledge-hub',
    eyebrow: 'Guides & Toolkits',
    title: 'Explore Knowledge Hub',
    description:
      'Access curated career roadmaps, AI & tech guides, interview prep playbooks, templates, and free educational resources.',
    ctaLabel: 'Visit Knowledge Hub',
    href: '/knowledge-hub',
  },
  herstory: {
    key: 'herstory',
    eyebrow: 'Stories & Voices',
    title: 'Read HerStory',
    description:
      'Read lived stories of resilience, career comebacks, and leadership shared by women in The Story Circle—or submit your own.',
    ctaLabel: 'Read Women’s Stories',
    href: '/herstory',
  },
  blog: {
    key: 'blog',
    eyebrow: 'Editorial Insights',
    title: 'Read Related Blogs',
    description:
      'Discover founder reflections, AI tool breakdowns, mentorship perspectives, and beginner guides from our community writers.',
    ctaLabel: 'Explore Our Blogs',
    href: '/blog',
  },
  about: {
    key: 'about',
    eyebrow: 'Mission & Team',
    title: 'About SheCodesHerWays',
    description:
      'Learn the story behind our women-led digital empowerment ecosystem, our inclusive approach, and our core contributors.',
    ctaLabel: 'Read Our Story',
    href: '/about',
  },
  member: {
    key: 'member',
    eyebrow: 'Official Network',
    title: 'Become a Member',
    description:
      'Join SheCodesHerWays in one click to unlock workshops, mentor circles, and generate your official digital membership card.',
    ctaLabel: 'Get Membership Card',
    href: '/member',
  },
  community: {
    key: 'community',
    eyebrow: 'Peer Support',
    title: 'Join Our Community',
    description:
      'Connect with fellow learners, share portfolio milestones, ask questions, and grow alongside supportive women peers.',
    ctaLabel: 'Visit Community Forum',
    href: '/community',
  },
  'course-spoken-english': {
    key: 'course-spoken-english',
    eyebrow: 'Academy Course · 12 Hours',
    title: 'Spoken English – Beginner to Advanced',
    description:
      'Build natural fluency, clear pronunciation, and workplace speaking confidence for interviews and global meetings.',
    ctaLabel: 'Start Spoken English',
    href: '/courses/spoken-english-beginner-to-advanced',
  },
  'course-confidence': {
    key: 'course-confidence',
    eyebrow: 'Academy Course · 10 Hours',
    title: 'Confidence Building & Personality Development',
    description:
      'Overcome imposter thoughts, own career gaps with clarity, and communicate with calm leadership presence.',
    ctaLabel: 'Start Confidence Course',
    href: '/courses/confidence-building-personality-development',
  },
  'course-freelancing': {
    key: 'course-freelancing',
    eyebrow: 'Academy Course · 14 Hours',
    title: 'Certificate in Freelancing & Remote Careers',
    description:
      'Package your skills into clear client offers, build proof samples, price sustainably, and thrive in remote teams.',
    ctaLabel: 'Start Freelancing Course',
    href: '/courses/certificate-in-freelancing-remote-careers',
  },
  'course-canva': {
    key: 'course-canva',
    eyebrow: 'Academy Course · 8 Hours',
    title: 'Canva Basics',
    description:
      'Design cohesive brand kits, social media carousels, presentations, and print-ready assets using grids and color harmony.',
    ctaLabel: 'Start Canva Basics',
    href: '/courses/canva-basics',
  },
  'course-content-creation': {
    key: 'course-content-creation',
    eyebrow: 'Academy Course · 10 Hours',
    title: 'Content Creation',
    description:
      'Plan content pillars, write high-retention hooks, film clean smartphone videos, and repurpose smartly across platforms.',
    ctaLabel: 'Start Content Creation',
    href: '/courses/content-creation',
  },
};

export function getEcosystemCards(keys: EcosystemLinkKey[]): EcosystemCardItem[] {
  return keys.map((key) => ECOSYSTEM_CARD_CATALOG[key]);
}
