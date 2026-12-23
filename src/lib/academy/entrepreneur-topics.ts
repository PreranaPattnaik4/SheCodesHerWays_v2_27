export interface EntrepreneurTopic {
  id: string;
  topicNumber: number;
  title: string;
  tutorialId: string;
  departmentLabel: string;
  outcome: string;
  companionCourseSlug: string;
  companionCourseTitle: string;
}

export interface EntrepreneurStage {
  stageNumber: string;
  id: string;
  title: string;
  stageCourseSlug: string;
  certificateTitle: string;
  certificateSubtitle: string;
  summary: string;
  deliverable: string;
  recommendedCourses: Array<{
    slug: string;
    title: string;
  }>;
  modules: EntrepreneurTopic[];
}

export const ENTREPRENEUR_STAGES: EntrepreneurStage[] = [
  {
    stageNumber: '01',
    id: 'stage-01',
    title: 'Discover Your Entrepreneurial Potential',
    stageCourseSlug: 'entrepreneurial-potential-and-mindset',
    certificateTitle: 'Certificate in Entrepreneurial Mindset & Discovery',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 01 track',
    summary:
      'Build an ownership mindset, identify your strongest skills, and spot everyday problems worth turning into viable businesses.',
    deliverable: 'Founder strengths map & problem-opportunity shortlist',
    recommendedCourses: [
      {
        slug: 'confidence-building-personality-development',
        title: 'Confidence Building & Personality Development',
      },
      {
        slug: 'spoken-english-beginner-to-advanced',
        title: 'Spoken English – Beginner to Advanced',
      },
    ],
    modules: [
      {
        id: 'ep-01-1',
        topicNumber: 1,
        title: 'Introduction to Entrepreneurship',
        tutorialId: 'ENT01',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Understand how modern women-led ventures start lean and grow sustainably.',
        companionCourseSlug: 'confidence-building-personality-development',
        companionCourseTitle: 'Confidence Building & Personality Development',
      },
      {
        id: 'ep-01-2',
        topicNumber: 2,
        title: 'Entrepreneurial Mindset',
        tutorialId: 'PERS02',
        departmentLabel: 'Dept 01 · Personality & Communication',
        outcome: 'Build decision confidence, calculated risk habits, and resilience.',
        companionCourseSlug: 'confidence-building-personality-development',
        companionCourseTitle: 'Confidence Building & Personality Development',
      },
      {
        id: 'ep-01-3',
        topicNumber: 3,
        title: 'Identifying Your Strengths and Skills',
        tutorialId: 'PERS01',
        departmentLabel: 'Dept 01 · Personality & Communication',
        outcome: 'Audit your natural abilities, industry knowledge, and founder fit.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-01-4',
        topicNumber: 4,
        title: 'Discovering Business Opportunities',
        tutorialId: 'ENT03',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Evaluate market demand, urgency, and recurring revenue potential.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-01-5',
        topicNumber: 5,
        title: 'Finding Problems Worth Solving',
        tutorialId: 'ENT02',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Pinpoint genuine buyer pain points in underserved everyday markets.',
        companionCourseSlug: 'spoken-english-beginner-to-advanced',
        companionCourseTitle: 'Spoken English – Beginner to Advanced',
      },
    ],
  },
  {
    stageNumber: '02',
    id: 'stage-02',
    title: 'Idea Development & Validation',
    stageCourseSlug: 'idea-development-and-market-validation',
    certificateTitle: 'Certificate in Market Research & Idea Validation',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 02 track',
    summary:
      'Move beyond assumptions by researching target buyers, mapping competitors, and validating real demand before spending capital.',
    deliverable: 'Customer discovery summary & validated idea brief',
    recommendedCourses: [
      {
        slug: 'spoken-english-beginner-to-advanced',
        title: 'Spoken English – Beginner to Advanced',
      },
      {
        slug: 'certificate-in-freelancing-remote-careers',
        title: 'Certificate in Freelancing & Remote Careers',
      },
    ],
    modules: [
      {
        id: 'ep-02-1',
        topicNumber: 6,
        title: 'Generating Business Ideas',
        tutorialId: 'ENT03',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Brainstorm practical business concepts grounded in skills and demand.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-02-2',
        topicNumber: 7,
        title: 'Identifying Target Customers',
        tutorialId: 'ENT05',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Define an Ideal Customer Profile with clear behaviors and triggers.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-02-3',
        topicNumber: 8,
        title: 'Market Research',
        tutorialId: 'ENT04',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Conduct structured research and discovery interviews that reveal truth.',
        companionCourseSlug: 'spoken-english-beginner-to-advanced',
        companionCourseTitle: 'Spoken English – Beginner to Advanced',
      },
      {
        id: 'ep-02-4',
        topicNumber: 9,
        title: 'Competitor Analysis',
        tutorialId: 'ENT06',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Benchmark existing solutions and carve out a clear, defensible niche.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-02-5',
        topicNumber: 10,
        title: 'Validating Your Business Idea',
        tutorialId: 'ENT09',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Run low-cost smoke tests, pre-orders, and waitlists to verify demand.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-02-6',
        topicNumber: 11,
        title: 'Understanding Customer Needs',
        tutorialId: 'MKT04',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Map how buyers evaluate value from awareness through repeat purchase.',
        companionCourseSlug: 'spoken-english-beginner-to-advanced',
        companionCourseTitle: 'Spoken English – Beginner to Advanced',
      },
    ],
  },
  {
    stageNumber: '03',
    id: 'stage-03',
    title: 'Business Planning & Strategy',
    stageCourseSlug: 'business-planning-and-venture-strategy',
    certificateTitle: 'Certificate in Business Strategy & Venture Planning',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 03 track',
    summary:
      'Turn validated insights into a coherent business model, sharp value proposition, profitable pricing, and clear operational goals.',
    deliverable: 'One-page Business Model Canvas & strategic launch plan',
    recommendedCourses: [
      {
        slug: 'certificate-in-freelancing-remote-careers',
        title: 'Certificate in Freelancing & Remote Careers',
      },
      {
        slug: 'confidence-building-personality-development',
        title: 'Confidence Building & Personality Development',
      },
    ],
    modules: [
      {
        id: 'ep-03-1',
        topicNumber: 12,
        title: 'Creating a Business Model',
        tutorialId: 'ENT08',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Choose the right revenue engine across services, products, or subscriptions.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-03-2',
        topicNumber: 13,
        title: 'Business Model Canvas',
        tutorialId: 'ENT07',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Map all 9 strategic pillars of your business on a single clear page.',
        companionCourseSlug: 'canva-basics',
        companionCourseTitle: 'Canva Basics',
      },
      {
        id: 'ep-03-3',
        topicNumber: 14,
        title: 'Developing a Business Plan',
        tutorialId: 'ENT20',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Synthesize market, operations, and 90-day milestones into an actionable plan.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-03-4',
        topicNumber: 15,
        title: 'Defining Your Value Proposition',
        tutorialId: 'ENT05',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Articulate why buyers choose your offer clearly in one compelling sentence.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-03-5',
        topicNumber: 16,
        title: 'Pricing Your Products and Services',
        tutorialId: 'ENT11',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Set confident prices anchored in customer value and healthy margins.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-03-6',
        topicNumber: 17,
        title: 'Setting Business Goals',
        tutorialId: 'ADV11',
        departmentLabel: 'Dept 10 · Leadership & Scaling',
        outcome: 'Track measurable growth KPIs, retention targets, and founder milestones.',
        companionCourseSlug: 'confidence-building-personality-development',
        companionCourseTitle: 'Confidence Building & Personality Development',
      },
    ],
  },
  {
    stageNumber: '04',
    id: 'stage-04',
    title: 'Finance & Business Fundamentals',
    stageCourseSlug: 'startup-finance-and-business-fundamentals',
    certificateTitle: 'Certificate in Startup Finance & Unit Economics',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 04 track',
    summary:
      'Master startup budgeting, unit economics, cash flow control, bootstrapping, and essential legal/compliance foundations.',
    deliverable: 'Startup budget tracker, margin calculator & compliance checklist',
    recommendedCourses: [
      {
        slug: 'certificate-in-freelancing-remote-careers',
        title: 'Certificate in Freelancing & Remote Careers',
      },
      {
        slug: 'confidence-building-personality-development',
        title: 'Confidence Building & Personality Development',
      },
    ],
    modules: [
      {
        id: 'ep-04-1',
        topicNumber: 18,
        title: 'Financial Literacy for Entrepreneurs',
        tutorialId: 'FIN01',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Build personal and business financial fluency without intimidation.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-04-2',
        topicNumber: 19,
        title: 'Startup Budgeting',
        tutorialId: 'FIN02',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Plan fixed costs, startup runway, and disciplined personal safety buffers.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-04-3',
        topicNumber: 20,
        title: 'Understanding Revenue and Profit',
        tutorialId: 'FIN06',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Separate top-line revenue from COGS, gross margin, and net profit.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-04-4',
        topicNumber: 21,
        title: 'Cash Flow Management',
        tutorialId: 'FIN08',
        departmentLabel: 'Dept 09 · Business Finance',
        outcome: 'Keep cash positive through smart payment milestones and expense timing.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-04-5',
        topicNumber: 22,
        title: 'Funding and Bootstrapping',
        tutorialId: 'ENT12',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Start lean from home and evaluate grants, accelerators, or outside capital.',
        companionCourseSlug: 'confidence-building-personality-development',
        companionCourseTitle: 'Confidence Building & Personality Development',
      },
      {
        id: 'ep-04-6',
        topicNumber: 23,
        title: 'Introduction to Business Compliance',
        tutorialId: 'ENT14',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Navigate business registrations, tax basics, and brand protection cleanly.',
        companionCourseSlug: 'spoken-english-beginner-to-advanced',
        companionCourseTitle: 'Spoken English – Beginner to Advanced',
      },
    ],
  },
  {
    stageNumber: '05',
    id: 'stage-05',
    title: 'Branding, Marketing & Sales',
    stageCourseSlug: 'branding-digital-marketing-and-sales',
    certificateTitle: 'Certificate in Brand Identity & Digital Marketing',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 05 track',
    summary:
      'Craft an unmistakable brand identity, launch your website, build organic and content channels, and win loyal paying customers.',
    deliverable: 'Brand kit, business website & customer acquisition engine',
    recommendedCourses: [
      {
        slug: 'canva-basics',
        title: 'Canva Basics',
      },
      {
        slug: 'content-creation',
        title: 'Content Creation',
      },
    ],
    modules: [
      {
        id: 'ep-05-1',
        topicNumber: 24,
        title: 'Creating Your Brand Identity',
        tutorialId: 'MKT03',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Design a cohesive palette, typography pairing, logo direction, and lookbook.',
        companionCourseSlug: 'canva-basics',
        companionCourseTitle: 'Canva Basics',
      },
      {
        id: 'ep-05-2',
        topicNumber: 25,
        title: 'Building a Business Website',
        tutorialId: 'TECH08',
        departmentLabel: 'Dept 08 · Build & Create',
        outcome: 'Launch a high-converting business website and lead capture page.',
        companionCourseSlug: 'canva-basics',
        companionCourseTitle: 'Canva Basics',
      },
      {
        id: 'ep-05-3',
        topicNumber: 26,
        title: 'Social Media Marketing',
        tutorialId: 'MKT05',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Grow organic visibility across Instagram, LinkedIn, and Pinterest.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-05-4',
        topicNumber: 27,
        title: 'Content Marketing',
        tutorialId: 'CRE02',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Publish story-driven blogs, carousels, and short videos that build trust.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-05-5',
        topicNumber: 28,
        title: 'Digital Marketing Fundamentals',
        tutorialId: 'MKT07',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Write persuasive benefit-first landing copy, SEO pages, and email funnels.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-05-6',
        topicNumber: 29,
        title: 'Customer Acquisition',
        tutorialId: 'ENT16',
        departmentLabel: 'Dept 06 · Entrepreneurship',
        outcome: 'Win your first 10–100 paying customers systematically through outreach and proof.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-05-7',
        topicNumber: 30,
        title: 'Sales and Customer Relationships',
        tutorialId: 'MKT10',
        departmentLabel: 'Dept 07 · Branding & Marketing',
        outcome: 'Turn WhatsApp, DMs, and onboarding into loyal repeat-buyer relationships.',
        companionCourseSlug: 'spoken-english-beginner-to-advanced',
        companionCourseTitle: 'Spoken English – Beginner to Advanced',
      },
    ],
  },
  {
    stageNumber: '06',
    id: 'stage-06',
    title: 'AI-Powered Entrepreneurship',
    stageCourseSlug: 'ai-powered-entrepreneurship-and-automation',
    certificateTitle: 'Certificate in Applied AI & Business Automation',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 06 track',
    summary:
      'Leverage Gemini, ChatGPT, no-code platforms, and intelligent automation to research faster, run lean operations, and build AI-enabled products.',
    deliverable: 'AI research workflow, automated business stack & live AI product MVP',
    recommendedCourses: [
      {
        slug: 'content-creation',
        title: 'Content Creation',
      },
      {
        slug: 'canva-basics',
        title: 'Canva Basics',
      },
    ],
    modules: [
      {
        id: 'ep-06-1',
        topicNumber: 31,
        title: 'Introduction to AI for Entrepreneurs',
        tutorialId: 'AI01',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Understand modern AI capabilities and high-leverage founder use cases.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-06-2',
        topicNumber: 32,
        title: 'Using ChatGPT and Gemini for Business',
        tutorialId: 'AI02',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Choose and prompt top AI partners cleanly for daily startup operations.',
        companionCourseSlug: 'spoken-english-beginner-to-advanced',
        companionCourseTitle: 'Spoken English – Beginner to Advanced',
      },
      {
        id: 'ep-06-3',
        topicNumber: 33,
        title: 'AI-Powered Market Research',
        tutorialId: 'AI04',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Synthesize industry reports, customer interviews, and competitor notes quickly.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-06-4',
        topicNumber: 34,
        title: 'AI for Business Planning',
        tutorialId: 'AI11',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Draft business plans, SOPs, and customer support workflows responsibly.',
        companionCourseSlug: 'confidence-building-personality-development',
        companionCourseTitle: 'Confidence Building & Personality Development',
      },
      {
        id: 'ep-06-5',
        topicNumber: 35,
        title: 'AI Content Creation and Marketing',
        tutorialId: 'CRE11',
        departmentLabel: 'Dept 03 · Design & Creative Tools',
        outcome: 'Repurpose brand campaigns ethically while preserving authentic voice.',
        companionCourseSlug: 'content-creation',
        companionCourseTitle: 'Content Creation',
      },
      {
        id: 'ep-06-6',
        topicNumber: 36,
        title: 'No-Code and Low-Code Business Tools',
        tutorialId: 'TECH05',
        departmentLabel: 'Dept 08 · Build & Create',
        outcome: 'Build directories, portals, and internal business apps without engineering bottlenecks.',
        companionCourseSlug: 'canva-basics',
        companionCourseTitle: 'Canva Basics',
      },
      {
        id: 'ep-06-7',
        topicNumber: 37,
        title: 'AI Automation for Small Businesses',
        tutorialId: 'AI08',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Automate leads, forms, summaries, and workspace tasks with Zapier and Make.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
      {
        id: 'ep-06-8',
        topicNumber: 38,
        title: 'Building AI-Powered Products and Services',
        tutorialId: 'AI15',
        departmentLabel: 'Dept 02 · AI & Emerging Tech',
        outcome: 'Design and prototype modern AI-enabled tools, micro-products, and services.',
        companionCourseSlug: 'certificate-in-freelancing-remote-careers',
        companionCourseTitle: 'Certificate in Freelancing & Remote Careers',
      },
    ],
  },
];

export const TOTAL_ENTREPRENEUR_TOPICS = ENTREPRENEUR_STAGES.reduce(
  (sum, stage) => sum + stage.modules.length,
  0
);

export function getStagesForCourseSlug(courseSlug: string): EntrepreneurStage[] {
  return ENTREPRENEUR_STAGES.filter(
    (stage) =>
      stage.stageCourseSlug === courseSlug ||
      stage.recommendedCourses.some((course) => course.slug === courseSlug) ||
      stage.modules.some((mod) => mod.companionCourseSlug === courseSlug)
  );
}
