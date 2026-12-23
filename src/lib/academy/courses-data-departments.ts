import { DEPARTMENTS, type Department, type TutorialItem } from '../learning-academy-data';
import { getLessonContent } from '../learning-academy-lessons';
import type { Course, CourseLesson, CourseModule, QuizQuestion } from './courses-types';

interface DepartmentCourseMeta {
  slug: string;
  title: string;
  certificateTitle: string;
  certificateSubtitle: string;
  credentialTier: Course['credentialTier'];
  category: string;
  tags: string[];
  difficulty: Course['difficulty'];
  rating: number;
  reviewCount: number;
  studentCount: number;
  estimatedHours: number;
  featured: boolean;
  publishedAt: string;
  thumbnail: string;
  instructorRole: string;
  instructorBio: string;
  moduleDefinitions: Array<{
    title: string;
    description: string;
    slice: [number, number];
  }>;
  quizQuestions: QuizQuestion[];
}

const DEPARTMENT_COURSE_META: Record<string, DepartmentCourseMeta> = {
  'personality-communication': {
    slug: 'personality-and-communication-mastery',
    title: 'Personality Development & Workplace Communication',
    certificateTitle: 'Certificate in Leadership & Executive Communication',
    certificateSubtitle: 'Awarded through Department 01 · Personality & Communication',
    credentialTier: 'Certificate of Completion',
    category: 'Communication',
    tags: ['Leadership', 'Confidence', 'Interview Skills', 'Spoken English'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 246,
    studentCount: 1340,
    estimatedHours: 14,
    featured: false,
    publishedAt: '2026-04-24',
    thumbnail: '/assets/courses/confidence-personality.jpg',
    instructorRole: 'Founder & Communication Coach, SheCodesHerWays Academy',
    instructorBio:
      'Mentors women across career transitions on executive communication, assertive boundaries, and poised public speaking.',
    moduleDefinitions: [
      {
        title: 'Module 1: Self-Awareness, Confidence & Presence',
        description: 'Build grounded self-trust, open posture, and calm public speaking skills.',
        slice: [0, 6],
      },
      {
        title: 'Module 2: Workplace & Digital Communication',
        description: 'Lead virtual calls, write clear workplace messages, and handle emotional dynamics.',
        slice: [6, 12],
      },
      {
        title: 'Module 3: Interviews, Feedback & Executive Leadership',
        description: 'Master STAR interviews, salary negotiation, conflict resolution, and leadership presence.',
        slice: [12, 18],
      },
    ],
    quizQuestions: [
      {
        id: 'd01-q1',
        question: 'What is the most effective way to overcome imposter thoughts when entering a new leadership or tech role?',
        options: [
          'Wait until you feel 100% fearless before ever speaking up.',
          'Build structured habits—Evidence Journals, STAR stories, and small repeated speaking wins.',
          'Avoid asking clarifying questions in meetings.',
          'Compare your Day 1 progress to someone else’s Year 10.',
        ],
        correctIndex: 1,
        explanation:
          'Confidence compounds through small, structured actions and concrete proof rather than waiting for fear to disappear.',
      },
      {
        id: 'd01-q2',
        question: 'Which structure creates crisp, credible answers during behavioral HR interviews?',
        options: [
          'Listing unrelated childhood hobbies first',
          'STAR (Situation, Task, Action, Result)',
          'Speaking quickly with zero pauses',
          'Giving one-word yes/no replies',
        ],
        correctIndex: 1,
        explanation:
          'The STAR method highlights your specific actions and measurable impact within a clear story arc.',
      },
      {
        id: 'd01-q3',
        question: 'How does assertive communication set healthy workplace boundaries?',
        options: [
          'By using aggressive ultimatums',
          'By saying yes to every request and feeling resentful later',
          'By stating realistic capacity and proposing clear alternatives calmly and respectfully',
          'By ignoring team messages',
        ],
        correctIndex: 2,
        explanation:
          'Assertiveness protects mutual respect—expressing limits honestly while offering constructive solutions.',
      },
      {
        id: 'd01-q4',
        question: 'What elevates clarity during virtual video meetings?',
        options: [
          'Camera angled at the ceiling, multitasking, and talking over others',
          'Eye-level framing, concise structured points, and active listening',
          'Reading a dense 10-page script word for word',
          'Keeping the camera off even while presenting',
        ],
        correctIndex: 1,
        explanation:
          'Eye-level framing and concise pacing build immediate credibility on remote video calls.',
      },
      {
        id: 'd01-q5',
        question: 'When receiving constructive feedback on a project, what shows executive presence?',
        options: [
          'Listening calmly without defensiveness, asking clarifying questions, and identifying one clear next improvement',
          'Taking every suggestion as a personal attack',
          'Interrupting immediately to justify every detail',
          'Stopping work on the project',
        ],
        correctIndex: 0,
        explanation:
          'Treating feedback as useful project data builds high trust with managers, peers, and clients.',
      },
    ],
  },
  'ai-emerging-tech': {
    slug: 'artificial-intelligence-and-prompt-engineering',
    title: 'Artificial Intelligence & Emerging Technologies',
    certificateTitle: 'Certificate in Applied AI & Prompt Engineering',
    certificateSubtitle: 'Awarded through Department 02 · AI & Emerging Tech',
    credentialTier: 'Certificate of Completion',
    category: 'AI & Automation',
    tags: ['Applied AI', 'Gemini & ChatGPT', 'Automation', 'AI Products'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 278,
    studentCount: 1520,
    estimatedHours: 14,
    featured: true,
    publishedAt: '2026-04-25',
    thumbnail: '/assets/courses/dept-02-ai-tech.jpg',
    instructorRole: 'Founder & Applied AI Educator, SheCodesHerWays Academy',
    instructorBio:
      'Equips women learners and builders to master prompt engineering, NotebookLM research, no-code automation, and ethical AI.',
    moduleDefinitions: [
      {
        title: 'Module 1: AI Literacy, Prompting & Research Synthesis',
        description: 'Understand modern models and apply structured prompts safely in daily workflows.',
        slice: [0, 6],
      },
      {
        title: 'Module 2: Custom Assistants, Automation & Multimodal AI',
        description: 'Build custom Gems/GPTs, connect Zapier/Make automations, and accelerate career or business tasks.',
        slice: [6, 11],
      },
      {
        title: 'Module 3: Responsible AI, Agents & Venture Capstone',
        description: 'Spot hallucinations, protect privacy, explore AI agents, and ship a personal AI micro-tool.',
        slice: [11, 16],
      },
    ],
    quizQuestions: [
      {
        id: 'd02-q1',
        question: 'Which four ingredients transform a vague AI prompt into reliable, high-quality output?',
        options: [
          'Typing in all caps with exclamation marks',
          'Role, Context, Clear Constraints, and Output Format Examples',
          'Asking twenty unrelated questions in one run-on sentence',
          'Avoiding any mention of the target audience',
        ],
        correctIndex: 1,
        explanation:
          'Giving the AI a clear Role, relevant Context, strict Constraints, and Format specs dramatically raises output precision.',
      },
      {
        id: 'd02-q2',
        question: 'What is the smartest habit when an AI assistant cites statistics or legal rules?',
        options: [
          'Publish them immediately without reading.',
          'Fact-check statistics and critical claims against trusted primary sources.',
          'Assume longer responses are always 100% accurate.',
          'Paste private client passwords into the chat to verify.',
        ],
        correctIndex: 1,
        explanation:
          'AI models can hallucinate plausible-sounding details; human verification keeps your work accurate and trustworthy.',
      },
      {
        id: 'd02-q3',
        question: 'How does NotebookLM help learners and founders research faster?',
        options: [
          'By grounding answers directly inside the documents, PDFs, and notes you upload',
          'By erasing uploaded notes automatically',
          'By replacing the need to read source quotes',
          'By designing print packaging files',
        ],
        correctIndex: 0,
        explanation:
          'Source-grounded notebooks keep citations linked directly to your uploaded material.',
      },
      {
        id: 'd02-q4',
        question: 'What privacy guardrail should every user follow with general AI chats?',
        options: [
          'Upload confidential client contracts and personal IDs freely.',
          'Remove or anonymize private personal data, credentials, and confidential records before prompting.',
          'Share passwords inside prompt specs.',
          'Disable browser security.',
        ],
        correctIndex: 1,
        explanation:
          'Anonymizing sensitive identifiers protects both personal privacy and client confidentiality.',
      },
      {
        id: 'd02-q5',
        question: 'What defines a strong AI micro-product opportunity?',
        options: [
          'Maximum technical complexity with no clear user problem',
          'Using AI workflows to save real people meaningful time on one painful recurring task',
          'Replacing customer service with broken loops',
          'Copying random demos without testing usability',
        ],
        correctIndex: 1,
        explanation:
          'Enduring AI micro-products focus on removing real workflow friction cleanly and reliably.',
      },
    ],
  },
  'design-creative-tools': {
    slug: 'design-and-creative-tools-mastery',
    title: 'Design, Digital Skills & Creative Tools',
    certificateTitle: 'Certificate in Graphic Design & Creative Systems',
    certificateSubtitle: 'Awarded through Department 03 · Design & Creative Tools',
    credentialTier: 'Certificate of Completion',
    category: 'Design & Creative Tools',
    tags: ['Canva', 'Graphic Design', 'Brand Kit', 'Visual Design'],
    difficulty: 'Beginner',
    rating: 4.8,
    reviewCount: 204,
    studentCount: 1120,
    estimatedHours: 10,
    featured: false,
    publishedAt: '2026-04-26',
    thumbnail: '/assets/courses/canva-basics.jpg',
    instructorRole: 'Design & Brand Educator, SheCodesHerWays Academy',
    instructorBio:
      'Teaches visual hierarchy, Canva systems, Adobe workflows, and editorial art direction for modern creators and studios.',
    moduleDefinitions: [
      {
        title: 'Module 1: Canva, Visual Hierarchy & Adobe Tools',
        description: 'Master layout grids, graphic design principles, Canva, Photoshop, Illustrator, and Express.',
        slice: [0, 6],
      },
      {
        title: 'Module 2: Editorial Art Direction & Visual Portfolios',
        description: 'Design polished decks, BELLA CULT-style editorial spreads, moodboards, and client-ready portfolios.',
        slice: [6, 12],
      },
    ],
    quizQuestions: [
      {
        id: 'd03-q1',
        question: 'Which four fundamentals prevent visual designs from feeling crowded or amateurish?',
        options: [
          'Neon glows, 7 fonts, zero margins, and tilted text',
          'Contrast, alignment, generous whitespace, and clear typographic hierarchy',
          'Filling 100% of every corner with clipart',
          'Using low-contrast gray text on light gray backgrounds',
        ],
        correctIndex: 1,
        explanation:
          'Balanced contrast, alignment, whitespace, and hierarchy guide the reader’s eye effortlessly.',
      },
      {
        id: 'd03-q2',
        question: 'How many font families should a clean brand visual or editorial deck normally stick to?',
        options: ['1–2 complementary fonts', '5–7 distinct display fonts', 'At least 10 fonts per page', 'A different font on every slide'],
        correctIndex: 0,
        explanation:
          'Pairing 1 distinctive headline face with 1 crisp body font ensures cohesion and readability.',
      },
      {
        id: 'd03-q3',
        question: 'When should you create vector graphics in Illustrator vs. photo edits in Photoshop?',
        options: [
          'Use vector paths for logos and scalable icons; use pixel editing for photo retouching and composites.',
          'Use pixel bitmaps for billboard logos.',
          'They have identical file exports in every case.',
          'Never export SVG files for the web.',
        ],
        correctIndex: 0,
        explanation:
          'Vector shapes stay razor sharp at any print or screen scale, while Photoshop excels at raster photography.',
      },
      {
        id: 'd03-q4',
        question: 'What transforms a generic Canva template into an original client asset?',
        options: [
          'Leaving placeholder text and default stock images unchanged',
          'Applying your Brand Kit colors/fonts, replacing stock visuals, and opening breathing room around text',
          'Adding bright drop shadows on every word',
          'Exporting at low 72dpi for print flyers',
        ],
        correctIndex: 1,
        explanation:
          'Customizing palette, typography, photography, and spacing builds distinct brand consistency.',
      },
      {
        id: 'd03-q5',
        question: 'What belongs inside a strong visual design portfolio case study?',
        options: [
          'Unlabeled screenshots with zero context',
          'The brief/problem solved, visual system choices (palette/type), and clean final mockups',
          'Twenty tiny blurry thumbnails packed into one slide',
          'Only pricing invoices',
        ],
        correctIndex: 1,
        explanation:
          'Clients and hiring teams hire designers who explain the thinking and business goal behind clean visuals.',
      },
    ],
  },
  'career-development-job-readiness': {
    slug: 'career-development-and-job-readiness',
    title: 'Career Development & Job Readiness',
    certificateTitle: 'Certificate in Career Readiness & Interview Mastery',
    certificateSubtitle: 'Awarded through Department 04 · Career & Job Readiness',
    credentialTier: 'Certificate of Completion',
    category: 'Career & Freelancing',
    tags: ['Career Readiness', 'Interview Skills', 'Portfolio', 'Leadership'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 261,
    studentCount: 1480,
    estimatedHours: 13,
    featured: true,
    publishedAt: '2026-04-27',
    thumbnail: '/assets/courses/dept-04-career-readiness.jpg',
    instructorRole: 'Career Strategy & Mentorship Lead, SheCodesHerWays Academy',
    instructorBio:
      'Supports graduates, career switchers, and women returning after career breaks to land meaningful roles with confidence.',
    moduleDefinitions: [
      {
        title: 'Module 1: Career Strategy, ATS Resume & LinkedIn',
        description: 'Chart your career direction, write ATS-friendly CVs, optimize LinkedIn, and build proof-of-work.',
        slice: [0, 5],
      },
      {
        title: 'Module 2: Interviews, Aptitude & Group Discussions',
        description: 'Ace HR behavioral rounds, technical questions, aptitude tests, and group discussions calmly.',
        slice: [5, 10],
      },
      {
        title: 'Module 3: Negotiation, Return-to-Work & Workplace Success',
        description: 'Communicate professionally, negotiate offers fairly, return after career breaks, and shine in your first 90 days.',
        slice: [10, 15],
      },
    ],
    quizQuestions: [
      {
        id: 'd04-q1',
        question: 'What makes a resume pass Applicant Tracking Systems (ATS) AND impress human recruiters?',
        options: [
          'Complex multi-column graphics and vague duty lists',
          'Clean single-column structure, role-aligned keywords, and measurable action-verb achievements',
          'Listing every hobby since primary school',
          'Sending the exact same unedited resume to every role',
        ],
        correctIndex: 1,
        explanation:
          'Clean formatting lets ATS parse cleanly, while concrete results immediately capture recruiter attention.',
      },
      {
        id: 'd04-q2',
        question: 'Why does a proof-of-work portfolio help career switchers and returners stand out?',
        options: [
          'It replaces the need to communicate cleanly.',
          'It demonstrates real capability through finished projects, even without a traditional recent job title.',
          'It hides your past accomplishments.',
          'It only matters for graphic painters.',
        ],
        correctIndex: 1,
        explanation:
          'Tangible case studies give hiring managers direct proof of how you think and execute today.',
      },
      {
        id: 'd04-q3',
        question: 'How should a candidate frame a career break during an interview?',
        options: [
          'Apologize nervously and try to skip past it.',
          'State it briefly and calmly, highlight any transferable skills or learning during that period, and pivot to current readiness.',
          'Leave the timeline completely blank without explanation.',
          'Assume breaks disqualify all candidates.',
        ],
        correctIndex: 1,
        explanation:
          'Poised, matter-of-fact framing signals self-awareness and readiness to contribute immediately.',
      },
      {
        id: 'd04-q4',
        question: 'What succeeds best in collaborative Group Discussions (GDs)?',
        options: [
          'Shouting over teammates to get the most airtime',
          'Speaking clearly with structured points, building on others’ ideas, and helping summarize consensus',
          'Staying completely silent until the end',
          'Memorizing aggressive slogans',
        ],
        correctIndex: 1,
        explanation:
          'Evaluators reward clarity, respectful listening, and constructive leadership inside group discussions.',
      },
      {
        id: 'd04-q5',
        question: 'When evaluating and negotiating a job offer, what strengthens your position?',
        options: [
          'Researching market salary ranges, reviewing total benefits, and framing requests around value delivered',
          'Making demands with zero market research',
          'Accepting instantly without reading the offer terms',
          'Comparing offers based solely on office snacks',
        ],
        correctIndex: 0,
        explanation:
          'Calm, market-grounded negotiation sets a respectful tone for your role.',
      },
    ],
  },
  'freelancing-remote-work': {
    slug: 'freelancing-remote-work-and-digital-services',
    title: 'Freelancing, Remote Work & Digital Services',
    certificateTitle: 'Certificate in Freelance Business & Remote Work',
    certificateSubtitle: 'Awarded through Department 05 · Freelancing & Remote Work',
    credentialTier: 'Certificate of Completion',
    category: 'Career & Freelancing',
    tags: ['Freelancing', 'Remote Work', 'Client Pitching', 'Portfolio'],
    difficulty: 'Beginner',
    rating: 4.8,
    reviewCount: 188,
    studentCount: 1020,
    estimatedHours: 12,
    featured: false,
    publishedAt: '2026-04-28',
    thumbnail: '/assets/courses/freelancing-remote.jpg',
    instructorRole: 'Remote Career & Creator Strategist, SheCodesHerWays Academy',
    instructorBio:
      'Helps women convert digital skills into independent client retainers, creator monetization, and global remote work.',
    moduleDefinitions: [
      {
        title: 'Module 1: Packaging Skills, Portfolio & Platforms',
        description: 'Identify marketable offers, assemble starter proof, optimize freelance platforms, and communicate with clients.',
        slice: [0, 6],
      },
      {
        title: 'Module 2: Proposals, Pricing & Global Remote Work',
        description: 'Write winning proposals, price profitably, work across time zones, and build sustainable creator income.',
        slice: [6, 14],
      },
    ],
    quizQuestions: [
      {
        id: 'd05-q1',
        question: 'What converts a freelance prospect far better than a generic copy-paste pitch?',
        options: [
          'Lowering your rate to $1/hour',
          'Referencing the client’s specific goal, proposing a clear first step, and attaching 1–2 relevant proof links',
          'Sending a 12-paragraph life story',
          'Promising unlimited revisions forever',
        ],
        correctIndex: 1,
        explanation:
          'Tailored proposals show genuine attention to the buyer’s problem and reduce perceived hiring risk.',
      },
      {
        id: 'd05-q2',
        question: 'Why should beginner freelancers build 2–3 self-initiated portfolio case studies early?',
        options: [
          'Clients want visual/written proof of your skill before paying for custom work.',
          'Freelance platforms forbid real work.',
          'It eliminates the need to talk to clients.',
          'It replaces clear contracts.',
        ],
        correctIndex: 0,
        explanation:
          'Thoughtful sample case studies bridge the zero-client gap quickly and professionally.',
      },
      {
        id: 'd05-q3',
        question: 'How do high-trust remote freelancers communicate across international time zones?',
        options: [
          'Going silent for two weeks until final delivery',
          'Sending concise proactive async updates covering completed milestones, blockers, and next steps',
          'Expecting clients to sit on live calls 6 hours daily',
          'Avoiding written documentation',
        ],
        correctIndex: 1,
        explanation:
          'Proactive asynchronous updates build tremendous trust with distributed international teams.',
      },
      {
        id: 'd05-q4',
        question: 'What prevents scope creep on fixed-price client projects?',
        options: [
          'Never writing down deliverables',
          'Specifying deliverables, revision rounds, timeline milestones, and change-request terms upfront',
          'Accepting every surprise add-on silently for free',
          'Working without deposits',
        ],
        correctIndex: 1,
        explanation:
          'Clear written boundaries keep projects fair and friendly for both client and freelancer.',
      },
      {
        id: 'd05-q5',
        question: 'How can service freelancers diversify beyond trading every hour for money?',
        options: [
          'Adding retainers, reusable digital templates, or specialized creator media kits',
          'Working 18 hours a day at half rate',
          'Refusing repeat clients',
          'Deleting past portfolios',
        ],
        correctIndex: 0,
        explanation:
          'Retainers and productized digital assets stabilize monthly income and protect founder time.',
      },
    ],
  },
  'entrepreneurship-startups': {
    slug: 'entrepreneurship-and-startup-development',
    title: 'Entrepreneurship & Startup Development',
    certificateTitle: 'Certificate in Venture Building & Startup Strategy',
    certificateSubtitle: 'Awarded through Department 06 · Entrepreneurship & Startups',
    credentialTier: 'Certificate of Completion',
    category: 'Entrepreneurship',
    tags: ['Entrepreneurship', 'Idea Validation', 'Business Model Canvas', 'Strategy'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 235,
    studentCount: 1290,
    estimatedHours: 18,
    featured: true,
    publishedAt: '2026-04-29',
    thumbnail: '/assets/courses/dept-06-startup-blueprint.jpg',
    instructorRole: 'Founder & Venture Mentor, SheCodesHerWays Academy',
    instructorBio:
      'Coaches early-stage women founders from customer discovery and Business Model Canvas to legal basics and pitch decks.',
    moduleDefinitions: [
      {
        title: 'Module 1: Idea Discovery, Interviews & Lean Canvas',
        description: 'Spot urgent buyer pains, run discovery interviews, map competitors, and complete your Business Model Canvas.',
        slice: [0, 7],
      },
      {
        title: 'Module 2: Validation, Pricing & Legal Foundations',
        description: 'Test demand cleanly with smoke tests, design an MVP offer, price for margin, bootstrap, and cover compliance.',
        slice: [7, 14],
      },
      {
        title: 'Module 3: First Customers, Pitch Deck & Launch Plan',
        description: 'Win your first 10 buyers, track unit economics, explore founder grants, build a 7-slide deck, and ship a 90-day launch plan.',
        slice: [14, 20],
      },
    ],
    quizQuestions: [
      {
        id: 'd06-q1',
        question: 'Why must founders run customer discovery interviews BEFORE writing code or ordering bulk inventory?',
        options: [
          'To confirm buyers experience the pain urgently and understand how they currently try to solve it',
          'To ask friends to compliment the logo',
          'Because discovery replaces product delivery',
          'To increase startup costs',
        ],
        correctIndex: 0,
        explanation:
          'Validating real buyer pain prevents spending months building something nobody needs urgently.',
      },
      {
        id: 'd06-q2',
        question: 'What is a smoke test or waitlist MVP?',
        options: [
          'A low-cost landing page or pilot offer measuring whether target buyers take real action before full buildout',
          'A 5-year office lease',
          'An unlaunched internal spreadsheet',
          'A paid billboard campaign with no website link',
        ],
        correctIndex: 0,
        explanation:
          'Smoke tests measure genuine commitment with minimal upfront cost.',
      },
      {
        id: 'd06-q3',
        question: 'When bringing on a co-founder, why establish clear role, decision, and equity vesting agreements early?',
        options: [
          'It aligns long-term expectations and protects the company if personal circumstances change.',
          'To make communication impossible',
          'Because startups never evolve',
          'To avoid dividing responsibilities',
        ],
        correctIndex: 0,
        explanation:
          'Transparent written agreements protect both friendships and venture continuity.',
      },
      {
        id: 'd06-q4',
        question: 'What belongs in a crisp 7-slide early-stage startup pitch deck?',
        options: [
          'Tiny walls of 10-point paragraphs on 45 slides',
          'Problem, Solution, Target Customer, Traction/Validation, Business Model, Team, and Next Milestones',
          'Only font swatches',
          'Unverified 10-year guesses with zero current customer proof',
        ],
        correctIndex: 1,
        explanation:
          'Clear 7-slide decks tell a coherent, proof-backed story of buyer urgency and execution.',
      },
      {
        id: 'd06-q5',
        question: 'How do most bootstrapped founders win their first 10 paying customers?',
        options: [
          'Through direct personal trust, community referrals, and tailored outreach solving a specific pain',
          'Waiting passively after publishing one social post',
          'Buying fake followers',
          'Hiding pricing',
        ],
        correctIndex: 0,
        explanation:
          'High-touch human outreach builds initial revenue and priceless buyer feedback.',
      },
    ],
  },
  'branding-marketing-ecommerce': {
    slug: 'branding-marketing-and-ecommerce-growth',
    title: 'Branding, Marketing & E-commerce',
    certificateTitle: 'Professional Certificate in Brand & E-Commerce',
    certificateSubtitle: 'Awarded through Department 07 · Branding & E-Commerce',
    credentialTier: 'Professional Certificate',
    category: 'Marketing & Growth',
    tags: ['Brand Identity', 'Digital Marketing', 'Social Media', 'Content Strategy'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 219,
    studentCount: 1180,
    estimatedHours: 24,
    featured: false,
    publishedAt: '2026-04-30',
    thumbnail: '/assets/courses/dept-07-ecommerce-brand.jpg',
    instructorRole: 'Brand, Content & E-Commerce Lead, SheCodesHerWays Academy',
    instructorBio:
      'Guides women founders across visual brand identity, storytelling, organic social, video editing, SEO, and online storefront launches.',
    moduleDefinitions: [
      {
        title: 'Module 1: Brand Strategy, Identity & Organic Channels',
        description: 'Define brand positioning, voice, lookbooks, buyer journeys, Instagram/LinkedIn growth, and landing copy.',
        slice: [0, 7],
      },
      {
        title: 'Module 2: SEO, Email, WhatsApp & Editorial Publishing',
        description: 'Build search visibility, lead magnets, WhatsApp commerce, influencer partnerships, Substack, and blogs.',
        slice: [7, 15],
      },
      {
        title: 'Module 3: E-Commerce Storefront, Video & Launch',
        description: 'Configure Shopify/WooCommerce, smartphone product photos, unboxing, store metrics, video, podcasting, and a 30-day calendar.',
        slice: [15, 27],
      },
    ],
    quizQuestions: [
      {
        id: 'd07-q1',
        question: 'What connects brand identity, content marketing, and e-commerce conversion?',
        options: [
          'Posting random discounts daily without knowing the buyer',
          'A consistent brand promise paired with trustworthy storytelling and friction-free buying journeys',
          'Copying rival brands word-for-word',
          'Hiding shipping and return details until after payment',
        ],
        correctIndex: 1,
        explanation:
          'Cohesive brand trust and clear benefit-driven product pages lift organic conversion naturally.',
      },
      {
        id: 'd07-q2',
        question: 'Why are email newsletters and WhatsApp catalogs vital alongside social media platforms?',
        options: [
          'You own your direct subscriber relationship regardless of social algorithm shifts.',
          'Social platforms guarantee 100% organic reach forever.',
          'Email has no call-to-action capability.',
          'They require hiring a film crew.',
        ],
        correctIndex: 0,
        explanation:
          'Owned lists protect recurring revenue and direct customer relationships over time.',
      },
      {
        id: 'd07-q3',
        question: 'What makes an e-commerce product page convert hesitant first-time shoppers?',
        options: [
          'Blurry dark photos and technical jargon only',
          'Crisp natural-light imagery, clear benefits, transparent specs/FAQs, and authentic customer proof',
          'Removing product dimensions and care instructions',
          'Forced account creation before viewing cart',
        ],
        correctIndex: 1,
        explanation:
          'Answering buyer questions clearly with proof removes hesitation right before checkout.',
      },
      {
        id: 'd07-q4',
        question: 'How does batching a 30-day social & video content calendar prevent creator burnout?',
        options: [
          'Separating strategy, filming, editing, and scheduling into calm focused sessions rather than daily panic',
          'Never tracking what resonated',
          'Filming 60 unrelated trends in one night without a niche',
          'Skipping audio clarity checks',
        ],
        correctIndex: 0,
        explanation:
          'Batch production keeps quality high while freeing mental space for customer care and product work.',
      },
      {
        id: 'd07-q5',
        question: 'Which store metric reveals whether shoppers like your product pages enough to buy?',
        options: [
          'Conversion rate alongside Average Order Value (AOV) and repeat purchase rate',
          'Raw page impressions alone',
          'Number of draft folder icons',
          'Total font weight installed',
        ],
        correctIndex: 0,
        explanation:
          'Tracking conversion rate, AOV, and repeat buyers measures real storefront health.',
      },
    ],
  },
  'build-create-products': {
    slug: 'build-create-ai-prototypes-apps-products',
    title: 'Build & Create: AI Prototypes, Apps & Products',
    certificateTitle: 'Professional Certificate in AI Product Building',
    certificateSubtitle: 'Awarded through Department 08 · Build & Create Products',
    credentialTier: 'Professional Certificate',
    category: 'Product & No-Code',
    tags: ['No-Code', 'AI Products', 'Applied AI', 'Website'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 292,
    studentCount: 1610,
    estimatedHours: 30,
    featured: true,
    publishedAt: '2026-05-01',
    thumbnail: '/assets/courses/dept-08-build-products.jpg',
    instructorRole: 'Product & Vibe Coding Lead, SheCodesHerWays Academy',
    instructorBio:
      'Teaches builders to move from vibe-coded AI apps and Figma flows to shipped websites, digital downloads, and tested physical MVPs.',
    moduleDefinitions: [
      {
        title: 'Module 1: Vibe Coding & Rapid Prototype Tools',
        description: 'Master vibe coding, user flows, Google AI Studio, Lovable, Bolt.new, v0, Framer, and prompt specs.',
        slice: [0, 8],
      },
      {
        title: 'Module 2: Databases, Debugging & Live Deployment',
        description: 'Wire auth/databases, AI APIs, GitHub syncing, debugging, mobile polish, and live Vercel/Firebase deploys.',
        slice: [8, 15],
      },
      {
        title: 'Module 3: Digital Product Creation & No-Code Builders',
        description: 'Design Figma clickable demos, sell Notion/Gumroad digital goods, and build Glide/Softr portals.',
        slice: [15, 22],
      },
      {
        title: 'Module 4: Physical MVPs, Brand Labs & Launch',
        description: 'Source suppliers, run CARMEN & ESSÉNORA labs, compute landed unit costs, beta test, and launch.',
        slice: [22, 35],
      },
    ],
    quizQuestions: [
      {
        id: 'd08-q1',
        question: 'What is the core principle of effective "vibe coding" when building a web prototype?',
        options: [
          'Prompting 20 unrelated features in one sentence without testing',
          'Writing clear screen-by-screen prompt specs and iterating calmly through Prompt → Preview → Refine',
          'Ignoring GitHub and mobile layout',
          'Never running the app until launch day',
        ],
        correctIndex: 1,
        explanation:
          'Incremental specs, version checkpoints, and live preview testing keep AI-assisted builds clean and reliable.',
      },
      {
        id: 'd08-q2',
        question: 'Why should builders sync working prototypes to GitHub regularly?',
        options: [
          'Version history protects working progress so you can roll back cleanly if a new change breaks.',
          'GitHub automatically writes marketing blogs.',
          'It disables CSS styling.',
          'It deletes local files.',
        ],
        correctIndex: 0,
        explanation:
          'Version checkpoints prevent accidental regressions while iterating fast.',
      },
      {
        id: 'd08-q3',
        question: 'What is "landed unit cost" when pricing physical consumer goods like candles or skincare?',
        options: [
          'The cost of raw materials alone',
          'All direct costs per unit including ingredients, packaging, labels, shipping/freight, and duties before retail margin',
          'Only website hosting fees',
          'A random guess based on competitor logos',
        ],
        correctIndex: 1,
        explanation:
          'Counting full landed costs protects healthy gross margins when scaling physical batches.',
      },
      {
        id: 'd08-q4',
        question: 'Before scaling production or custom software engineering, why run small-batch beta tests?',
        options: [
          'Real users immediately expose usability friction, labeling questions, and Version 2.0 priorities safely.',
          'To hide the product permanently',
          'To double MOQ inventory risks',
          'Because beta users forbid feedback',
        ],
        correctIndex: 0,
        explanation:
          'Small-batch real feedback turns guesses into confident Version 2.0 improvements.',
      },
      {
        id: 'd08-q5',
        question: 'How do digital + physical product hybrids elevate customer delight?',
        options: [
          'Adding clean QR onboarding guides, burn/care videos, or interactive web companions to physical packages',
          'Omitting usage instructions completely',
          'Removing packaging safety labels',
          'Charging double for broken links',
        ],
        correctIndex: 0,
        explanation:
          'Thoughtful digital onboarding elevates everyday physical unboxing into a memorable brand experience.',
      },
    ],
  },
  'financial-literacy-business-finance': {
    slug: 'financial-literacy-and-business-finance',
    title: 'Financial Literacy & Business Finance',
    certificateTitle: 'Certificate in Personal Wealth & Business Finance',
    certificateSubtitle: 'Awarded through Department 09 · Business Finance',
    credentialTier: 'Certificate of Completion',
    category: 'Business Finance',
    tags: ['Startup Finance', 'Unit Economics', 'Cash Flow', 'Bootstrapping'],
    difficulty: 'Beginner',
    rating: 4.8,
    reviewCount: 176,
    studentCount: 950,
    estimatedHours: 11,
    featured: false,
    publishedAt: '2026-05-02',
    thumbnail: '/assets/courses/stage-04-finance.jpg',
    instructorRole: 'Financial Literacy & Venture Mentor, SheCodesHerWays Academy',
    instructorBio:
      'Empowers women to build personal emergency funds, invest steadily, master business margins, and forecast 12-month cash flow.',
    moduleDefinitions: [
      {
        title: 'Module 1: Personal Money Confidence, Budgeting & Wealth',
        description: 'Build money confidence, 6-month safety nets, smart banking, compounding SIPs, and account separation.',
        slice: [0, 5],
      },
      {
        title: 'Module 2: Unit Economics, Bookkeeping, Taxes & Forecasts',
        description: 'Master COGS, P&L sheets, cash flow, invoicing, tax deductions, 12-month runway models, and financing.',
        slice: [5, 13],
      },
    ],
    quizQuestions: [
      {
        id: 'd09-q1',
        question: 'Why build a 6-month personal emergency safety net alongside growing a business or career?',
        options: [
          'It creates financial calm so you never accept toxic roles or underpriced clients out of panic.',
          'To stop tracking expenses',
          'Because savings accounts generate revenue automatically',
          'To avoid invoicing clients',
        ],
        correctIndex: 0,
        explanation:
          'Personal safety buffers give founders and professionals strategic freedom and clear judgment.',
      },
      {
        id: 'd09-q2',
        question: 'Why must freelance and business transactions stay separate from personal grocery accounts?',
        options: [
          'It lets you track true business profitability, simplify tax filings, and monitor cash flow accurately.',
          'Personal banks charge higher product costs.',
          'Spreadsheets stop working otherwise.',
          'To avoid keeping receipts.',
        ],
        correctIndex: 0,
        explanation:
          'Clean separation keeps profit visibility and tax compliance effortless year-round.',
      },
      {
        id: 'd09-q3',
        question: 'What does Break-Even Point measure for a small business?',
        options: [
          'The exact unit or revenue volume where total sales cover fixed and variable costs without loss',
          'The date you register a social handle',
          'Total follower growth in January',
          'Maximum ad impressions',
        ],
        correctIndex: 0,
        explanation:
          'Knowing your break-even target turns monthly sales goals into concrete math.',
      },
      {
        id: 'd09-q4',
        question: 'Which statement accurately contrasts Revenue and Net Profit?',
        options: [
          'Revenue is total top-line sales; Net Profit is what remains after COGS, fixed overhead, marketing, and tax reserves.',
          'They are always the exact same dollar number.',
          'Net Profit ignores direct material costs.',
          'Revenue never includes client payments.',
        ],
        correctIndex: 0,
        explanation:
          'Healthy businesses optimize margins and net profit, not vanity top-line sales alone.',
      },
      {
        id: 'd09-q5',
        question: 'How does setting payment milestones protect small-business cash flow?',
        options: [
          'Collecting upfront deposits and stage payments avoids funding client work entirely out of your own pocket.',
          'Delivering all work before sending an invoice guarantees faster cash.',
          'Never tracking overdue balances speeds growth.',
          'Ignoring tax reserves increases net worth.',
        ],
        correctIndex: 0,
        explanation:
          'Milestone deposits keep operating cash healthy while projects are underway.',
      },
    ],
  },
  'advanced-scaling-leadership': {
    slug: 'leadership-scaling-and-global-impact',
    title: 'Leadership, Scaling & Global Impact',
    certificateTitle: 'Certificate in Venture Scaling & Global Leadership',
    certificateSubtitle: 'Awarded through Department 10 · Scaling & Global Impact',
    credentialTier: 'Certificate of Completion',
    category: 'Leadership & Scaling',
    tags: ['Leadership', 'Strategy', 'Remote Work', 'Entrepreneurship'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 164,
    studentCount: 840,
    estimatedHours: 12,
    featured: false,
    publishedAt: '2026-05-03',
    thumbnail: '/assets/courses/dept-10-leadership-scaling.jpg',
    instructorRole: 'Venture & Leadership Director, SheCodesHerWays Academy',
    instructorBio:
      'Guides founders and senior builders through team delegation, SOP systems, global grants, partnerships, and long-term impact.',
    moduleDefinitions: [
      {
        title: 'Module 1: Team Leadership, Roadmapping & SOP Systems',
        description: 'Step into team leadership, prioritize product roadmaps, hire well, build SOPs, forge partnerships, and win grants.',
        slice: [0, 6],
      },
      {
        title: 'Module 2: Venture Capital, Consulting & Impact Roadmap',
        description: 'Understand cap tables, inclusive cultures, global consulting, thought leadership, KPIs, and your 12-month impact demo.',
        slice: [6, 12],
      },
    ],
    quizQuestions: [
      {
        id: 'd10-q1',
        question: 'What shifts when moving from an individual contributor to a confident team or project leader?',
        options: [
          'Doing every single task yourself faster at midnight',
          'Setting clear outcomes, delegating ownership with helpful context, and unblocking teammates',
          'Withholding feedback until annual reviews',
          'Avoiding written processes',
        ],
        correctIndex: 1,
        explanation:
          'Effective leaders multiply impact through clarity, trust, and team enablement.',
      },
      {
        id: 'd10-q2',
        question: 'Why are Standard Operating Procedures (SOPs) essential before scaling volume?',
        options: [
          'They keep quality repeatable without forcing the founder to supervise every routine step.',
          'They prevent hiring.',
          'They double support tickets.',
          'They replace product strategy.',
        ],
        correctIndex: 0,
        explanation:
          'Clear SOPs protect consistency and prevent founder burnout as demand grows.',
      },
      {
        id: 'd10-q3',
        question: 'What makes a grant, fellowship, or accelerator application stand out?',
        options: [
          'Generic mission slogans with no evidence',
          'Clear problem urgency, demonstrated early traction/proof, and a concrete milestone plan for the funds',
          'Sending an incomplete draft past the deadline',
          'Omitting who benefits from the work',
        ],
        correctIndex: 1,
        explanation:
          'Selection committees fund clear problem clarity backed by real execution momentum.',
      },
      {
        id: 'd10-q4',
        question: 'What does a startup "cap table" track?',
        options: [
          'Daily office expenses',
          'Ownership percentages, founder equity shares, option pools, and investor stakes',
          'Social media hashtags',
          'Shipping weight limits',
        ],
        correctIndex: 1,
        explanation:
          'Understanding cap tables prevents unexpected ownership dilution during financing rounds.',
      },
      {
        id: 'd10-q5',
        question: 'How do high-trust organizations sustain ethical, inclusive growth?',
        options: [
          'Psychological safety, transparent expectations, fair recognition, and measurable outcome accountability',
          'Secret rules and shifting goals',
          'Rewarding burnout over sustainability',
          'Ignoring diverse customer feedback',
        ],
        correctIndex: 0,
        explanation:
          'Inclusive cultures pair psychological safety with clear ownership and measurable impact.',
      },
    ],
  },
};

function slugifyPart(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 68);
}

function parseMinutes(estimatedTime: string): number {
  const match = estimatedTime.match(/\d+/);
  return match ? parseInt(match[0], 10) : 45;
}

function tutorialToMarkdown(tut: TutorialItem, dept: Department): string {
  const content = getLessonContent(tut, dept);
  const parts: string[] = [];

  parts.push(`## Overview`);
  parts.push(content.overviewSummary);
  parts.push(`**Designed for:** ${content.targetAudience}`);

  if (content.learningObjectives.length > 0) {
    parts.push(`### What You Will Master`);
    parts.push(content.learningObjectives.map((obj) => `- ${obj}`).join('\n'));
  }

  if (content.introduction.length > 0) {
    parts.push(`### Context & Core Perspective`);
    parts.push(content.introduction.join('\n\n'));
  }

  for (const mod of content.modules) {
    parts.push(`## Part ${mod.moduleNumber}: ${mod.title}`);
    parts.push(mod.concept);

    if (mod.terminology && mod.terminology.length > 0) {
      parts.push(`### Essential Terminology`);
      parts.push(mod.terminology.map((t) => `- **${t.term}:** ${t.definition}`).join('\n'));
    }

    if (mod.steps.length > 0) {
      parts.push(`### Actionable Steps`);
      parts.push(mod.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n'));
    }

    if (mod.tableData && mod.tableData.rows.length > 0) {
      parts.push(`### Practical Comparison`);
      parts.push(
        mod.tableData.rows
          .map((row) => `- **${row[0]}:** ${row.slice(1).join(' · ')}`)
          .join('\n')
      );
    }

    if (mod.example) {
      parts.push(`> **Practical Example:** ${mod.example}`);
    }
    if (mod.commonMistake) {
      parts.push(`> **Watch Out For:** ${mod.commonMistake}`);
    }
    if (mod.tip) {
      parts.push(`> **Mentor Tip:** ${mod.tip}`);
    }
  }

  parts.push(`## Guided Walkthrough: ${content.practicalDemonstration.title}`);
  if (content.practicalDemonstration.toolsRequired.length > 0) {
    parts.push(
      `**Tools Used:** ${content.practicalDemonstration.toolsRequired.join(', ')}`
    );
  }
  parts.push(
    content.practicalDemonstration.steps.map((s, idx) => `${idx + 1}. ${s}`).join('\n')
  );
  parts.push(
    `> **Expected Outcome:** ${content.practicalDemonstration.expectedOutput}`
  );

  return parts.join('\n\n');
}

function buildLessonFromTutorial(tut: TutorialItem, dept: Department, idxInDept: number): CourseLesson {
  const content = getLessonContent(tut, dept);
  const slug = slugifyPart(`${tut.id}-${tut.title}`);

  const expandableTopics: NonNullable<CourseLesson['expandableTopics']> = [
    {
      title: `Hands-On Activity: ${content.practicalExercise.title}`,
      summary: 'Apply this lesson to your real project or career goal.',
      details: [
        ...content.practicalExercise.instructions,
        `Deliverables: ${content.practicalExercise.deliverables.join(' · ')}`,
      ],
    },
    {
      title: `Portfolio Mini Project: ${content.miniProject.title}`,
      summary: content.miniProject.objective,
      details: [
        ...content.miniProject.steps,
        `Final Output: ${content.miniProject.deliverables.join(' · ')}`,
      ],
    },
    {
      title: 'Self-Check Questions & Completion Checklist',
      summary: 'Confirm core readiness before moving to the next lesson.',
      details: [
        ...content.knowledgeCheck.shortAnswers.map(
          (sa) => `Prompt: ${sa.question} — Key insight: ${sa.sampleAnswer}`
        ),
        ...content.completionChecklist,
      ],
    },
  ];

  return {
    slug,
    title: `${idxInDept + 1}. ${tut.title} (${tut.id})`,
    durationMinutes: parseMinutes(tut.estimatedTime),
    type: 'lesson',
    summary: content.overviewSummary,
    contentMarkdown: tutorialToMarkdown(tut, dept),
    expandableTopics,
  };
}

function buildDepartmentCourses(): {
  courses: Course[];
  tutorialMap: Record<
    string,
    {
      courseSlug: string;
      lessonSlug: string;
      courseTitle: string;
      certificateTitle: string;
    }
  >;
  departmentSlugMap: Record<string, string>;
} {
  const courses: Course[] = [];
  const tutorialMap: Record<
    string,
    {
      courseSlug: string;
      lessonSlug: string;
      courseTitle: string;
      certificateTitle: string;
    }
  > = {};
  const departmentSlugMap: Record<string, string> = {};

  for (const dept of DEPARTMENTS) {
    const meta = DEPARTMENT_COURSE_META[dept.id];
    if (!meta) continue;

    departmentSlugMap[dept.id] = meta.slug;

    const modules: CourseModule[] = meta.moduleDefinitions.map((modDef, modIdx) => {
      const [start, end] = modDef.slice;
      const sliceTutorials = dept.tutorials.slice(start, end);
      const lessons: CourseLesson[] = sliceTutorials.map((tut, localIdx) => {
        const globalIdx = start + localIdx;
        const lesson = buildLessonFromTutorial(tut, dept, globalIdx);
        tutorialMap[tut.id] = {
          courseSlug: meta.slug,
          lessonSlug: lesson.slug,
          courseTitle: meta.title,
          certificateTitle: meta.certificateTitle,
        };
        return lesson;
      });

      const isLastModule = modIdx === meta.moduleDefinitions.length - 1;
      if (isLastModule) {
        lessons.push({
          slug: `${dept.id}-final-assessment-quiz`,
          title: `Final Assessment Quiz · Department ${dept.number}`,
          durationMinutes: 15,
          type: 'quiz',
          summary: `Verify your mastery across Department ${dept.number} (${dept.shortName}) to unlock your official ${meta.certificateTitle}.`,
          contentMarkdown: `## Department ${dept.number} Final Assessment\n\nComplete all 5 scenario questions with a score of **70% or higher** to unlock your **${meta.certificateTitle}**.`,
          quizQuestions: meta.quizQuestions,
        });
      }

      return {
        id: `mod-dept-${dept.number}-${modIdx + 1}`,
        title: modDef.title,
        description: modDef.description,
        lessons,
      };
    });

    const whatYouWillLearn = [
      ...dept.learningOutcomes,
      `Hands-on deliverables: ${dept.practicalSummary}`,
      `Complete ${dept.tutorials.length} structured step-by-step lessons with interactive self-checks`,
      `Earn the ${meta.certificateTitle} upon completing the curriculum and final assessment`,
    ];

    courses.push({
      slug: meta.slug,
      title: meta.title,
      certificateTitle: meta.certificateTitle,
      certificateSubtitle: meta.certificateSubtitle,
      credentialTier: meta.credentialTier,
      departmentId: dept.id,
      shortDescription: dept.purpose,
      fullDescription: `${dept.purpose} Structured under ${dept.phase}, this complete certificate course brings together all ${dept.tutorials.length} hands-on ${dept.shortName} lessons into one guided progression with practical projects (${dept.practicalSummary}) and a verified final assessment.`,
      category: meta.category,
      tags: meta.tags,
      difficulty: meta.difficulty,
      rating: meta.rating,
      reviewCount: meta.reviewCount,
      studentCount: meta.studentCount,
      estimatedHours: meta.estimatedHours,
      priceLabel: 'Free',
      featured: meta.featured,
      publishedAt: meta.publishedAt,
      thumbnail: meta.thumbnail,
      instructor: {
        name: 'SheCodesHerWays Teams',
        role: meta.instructorRole,
        bio: meta.instructorBio,
      },
      whatYouWillLearn,
      modules,
    });
  }

  return { courses, tutorialMap, departmentSlugMap };
}

const built = buildDepartmentCourses();

export const COURSES_DEPARTMENTS: Course[] = built.courses;
export const TUTORIAL_COURSE_MAP = built.tutorialMap;
export const DEPARTMENT_COURSE_SLUG_MAP = built.departmentSlugMap;

export function getCourseLessonRouteForTutorial(tutorialId: string): string {
  const entry = TUTORIAL_COURSE_MAP[tutorialId];
  if (entry) {
    return `/learn/${entry.courseSlug}/${entry.lessonSlug}`;
  }
  return `/learning-academy/tutorial/${tutorialId}`;
}

export function getCourseSlugForDepartment(departmentId: string): string | undefined {
  return DEPARTMENT_COURSE_SLUG_MAP[departmentId];
}
