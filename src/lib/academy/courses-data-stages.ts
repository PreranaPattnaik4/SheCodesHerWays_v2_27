import type { Course } from './courses-types';

export const COURSES_STAGES: Course[] = [
  {
    slug: 'entrepreneurial-potential-and-mindset',
    title: 'Stage 01: Discover Your Entrepreneurial Potential',
    certificateTitle: 'Certificate in Entrepreneurial Mindset & Discovery',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 01 track',
    credentialTier: 'Certificate of Completion',
    entrepreneurStageId: 'stage-01',
    shortDescription:
      'Build an ownership mindset, audit your transferable skills, and uncover everyday buyer problems worth turning into a viable venture.',
    fullDescription:
      'Every durable business begins long before a logo or website—it begins with founder clarity. In this Stage 01 certificate course, you will demystify modern lean entrepreneurship, replace perfectionism with structured action habits, map your highest-value skills, and learn to spot real, underserved problems around you.',
    category: 'Entrepreneurship',
    tags: ['Entrepreneurship', 'Mindset', 'Problem Discovery', 'Founder Skills'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 184,
    studentCount: 890,
    estimatedHours: 6,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-16',
    thumbnail: '/assets/courses/stage-01-entrepreneurship.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Venture Mentor, SheCodesHerWays Academy',
      bio: 'Guides first-time women founders from initial curiosity to clear, confidence-backed entrepreneurial execution.',
    },
    whatYouWillLearn: [
      'Understand how lean women-led businesses start small and grow sustainably',
      'Shift from hesitation and perfectionism into a resilient, test-and-learn mindset',
      'Audit your natural strengths, lived domain expertise, and transferable skills',
      'Distinguish passing trends from genuine, repeatable business opportunities',
      'Interview people effectively to spot urgent buyer pain points worth solving',
      'Leave with a written Founder Strengths Map and Opportunity Shortlist',
    ],
    modules: [
      {
        id: 'mod-ep1-1',
        title: 'Module 1: Foundations of Entrepreneurial Thinking',
        description: 'Build founder clarity, resilient decision habits, and self-awareness.',
        lessons: [
          {
            slug: 'introduction-to-entrepreneurship',
            title: '1.1 Introduction to Entrepreneurship',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Understand how modern micro-businesses, service studios, and digital ventures launch lean without massive upfront capital.',
            contentMarkdown: `## What Entrepreneurship Really Means Today

You do not need venture capital, a downtown office, or a ten-person team to become an entrepreneur. Modern entrepreneurship means **creating measurable value for real people and capturing a fair return**—starting right where you are.

### Three Accessible Entry Paths

- **Service-First Ventures**: Turn a skill—communication, design, bookkeeping, tutoring, or social media management—into paid client retainers.
- **Digital & Creator Products**: Package templates, study kits, cohorts, or guides once and serve learners everywhere.
- **Curated Commerce & Local Brands**: Launch small-batch skincare, candles, apparel, or specialty services built around a clear community need.

> The safest way to start is small, customer-funded, and focused on one clear outcome for one specific group of buyers.`,
            expandableTopics: [
              {
                title: 'Myth vs. Reality for First-Time Founders',
                summary: 'Let go of three common myths that keep talented women waiting on the sidelines.',
                details: [
                  'Myth: You need a completely original invention. Reality: Most thriving businesses solve familiar problems with better care, speed, or clarity.',
                  'Myth: You must quit your income immediately. Reality: Building on evenings and weekends reduces pressure and keeps your judgment sharp.',
                  'Myth: Founders never feel uncertain. Reality: Confidence grows after your first small customer win, not before.',
                ],
              },
            ],
          },
          {
            slug: 'entrepreneurial-mindset',
            title: '1.2 Entrepreneurial Mindset',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Develop ownership thinking, calculated experimentation, and healthy resilience when plans evolve.',
            contentMarkdown: `## Replacing Perfectionism With Experiments

Employees are often rewarded for getting everything right on the first try. Entrepreneurs win by running **small, reversible experiments** quickly and learning directly from feedback.

### Core Habits of Strong Founders

1. **Bias Toward Small Action**: Ask *"What is the 48-hour version of this test?"* instead of planning silently for six months.
2. **Feedback Over Ego**: Treat a polite "no" as free market data, never as a verdict on your worth.
3. **Calm Resourcefulness**: Focus first on what you already have—your network, phone, skills, and community trust.`,
            expandableTopics: [
              {
                title: 'The 48-Hour Action Reset',
                summary: 'A practical ritual whenever procrastination or overthinking slows your launch.',
                details: [
                  'Write down the single riskiest assumption in your plan.',
                  'Choose one tiny step—two outreach messages or one rough sample—you can finish in under 60 minutes.',
                  'Review what happened objectively and pick your next step.',
                ],
              },
            ],
          },
          {
            slug: 'identifying-your-strengths-and-skills',
            title: '1.3 Identifying Your Strengths and Skills',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Map your technical skills, interpersonal strengths, lived experiences, and credibility unfair advantages.',
            contentMarkdown: `## Auditing Your Founder-Market Fit

Your strongest business ideas sit at the intersection of **three circles**: what you can do reliably, what others frequently ask you for help with, and what buyers willingly pay to solve.

### The 3-Column Strengths Inventory

- **Hard & Craft Skills**: Writing, Canva design, spreadsheets, teaching, coding, photography, organizing events, or crafting products.
- **Human & Trust Strengths**: Explaining complex ideas simply, calming stressed clients, spotting visual detail, or coordinating logistics.
- **Lived Context**: Industries, languages, life transitions, or local communities you already understand deeply.`,
            expandableTopics: [
              {
                title: 'Questions That Reveal Hidden Strengths',
                summary: 'Ask three friends or former colleagues what they trust you with most.',
                details: [
                  'What do people routinely message you asking how to do?',
                  'Which task feels surprisingly easy to you while others find it frustrating?',
                  'What problem have you already solved personally in the past two years?',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-ep1-2',
        title: 'Module 2: Opportunity Discovery & Assessment',
        description: 'Spot viable demand signals and verify genuine customer pain points.',
        lessons: [
          {
            slug: 'discovering-business-opportunities',
            title: '2.1 Discovering Business Opportunities',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Evaluate everyday market shifts, recurring frustrations, and willingness-to-pay before committing time.',
            contentMarkdown: `## Where Real Opportunities Hide

Opportunities rarely arrive as lightning bolts—they show up where **time is wasted, instructions are confusing, or existing options feel impersonal**.

### Four Demand Signals to Watch

1. **Workarounds**: People stitching together three spreadsheets or WhatsApp groups to manage a simple task.
2. **Repeated Spending**: Categories where buyers already spend regularly and search for trustworthy alternatives.
3. **Life & Career Transitions**: Returning to work, launching a side brand, relocating, or learning AI tools.
4. **Rising Expectations**: Customers demanding cleaner design, faster service, or relatable local context.`,
            expandableTopics: [
              {
                title: 'Quick Opportunity Scorecard',
                summary: 'Rate any business angle from 1–5 across urgency, reachability, and delivery speed.',
                details: [
                  'Urgency: Does postponing a fix cost the buyer money, time, or confidence?',
                  'Reachability: Can you reach 20 prospective buyers this week without paid ads?',
                  'Delivery Speed: Can you deliver a clean first version within 14 days?',
                ],
              },
            ],
          },
          {
            slug: 'finding-problems-worth-solving',
            title: '2.2 Finding Problems Worth Solving',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Separate mild "nice-to-have" wishes from high-priority pain points buyers actively seek to fix.',
            contentMarkdown: `## Vitamins vs. Painkillers

A "vitamin" idea sounds pleasant in casual conversation (*"Oh, that would be nice!"*). A **painkiller** solves an annoying, expensive, or recurring bottleneck people already want off their plate today.

### How to Confirm a Problem Matters

- **Past Behavior Beats Future Promises**: Ask *"How did you handle this last month?"* rather than *"Would you use an app for this?"*
- **Follow the Time or Budget Leak**: Problems that save hours each week or prevent costly mistakes earn fast trust.
- **Write a Clear Problem Statement**: *"[Specific audience] struggles to [specific task] because [root friction], resulting in [measurable cost]."*`,
            expandableTopics: [
              {
                title: 'Five Non-Leading Discovery Questions',
                summary: 'Listen without pitching during early discovery conversations.',
                details: [
                  'Walk me through the last time you dealt with this problem.',
                  'What was the hardest or slowest part of that process?',
                  'What have you already tried, and what fell short?',
                ],
              },
            ],
          },
          {
            slug: 'stage-01-assessment-quiz',
            title: '2.3 Stage 01 Final Assessment Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Verify your grasp of entrepreneurial mindset, strengths mapping, and problem discovery to earn your Stage 01 Certificate.',
            contentMarkdown: `## Stage 01 Assessment

Score **70% or higher** on this 5-question check to unlock your **Certificate in Entrepreneurial Mindset & Discovery**.`,
            quizQuestions: [
              {
                id: 'ep1-q1',
                question: 'What is the smartest way for a first-time founder to begin an entrepreneurial venture?',
                options: [
                  'Spend a full year building in secret before talking to buyers.',
                  'Start lean with a reversible experiment solving one clear problem for a specific audience.',
                  'Wait until you raise outside investor capital and lease an office.',
                  'Copy a giant corporation across every product category at once.',
                ],
                correctIndex: 1,
                explanation:
                  'Lean experimentation lets you validate demand and build confidence quickly with minimal financial risk.',
              },
              {
                id: 'ep1-q2',
                question: 'How does an entrepreneurial mindset treat a polite "no" from a prospective customer?',
                options: [
                  'As proof that the founder lacks talent.',
                  'As a reason to delete the project immediately.',
                  'As objective market feedback that sharpens the offer or audience fit.',
                  'As a sign to triple ad spending right away.',
                ],
                correctIndex: 2,
                explanation:
                  'Separating ego from feedback turns early rejections into practical insights about buyer urgency and positioning.',
              },
              {
                id: 'ep1-q3',
                question: 'Which three elements intersect to create strong founder-market fit?',
                options: [
                  'Random trends, complex jargon, and heavy debt',
                  'Your reliable skills, problems people already ask you about, and willingness to pay',
                  'Only formal degrees, office size, and social media follower count',
                  'Logo design, color palettes, and company naming',
                ],
                correctIndex: 1,
                explanation:
                  'Durable ventures combine what you deliver reliably with genuine buyer demand and fair compensation.',
              },
              {
                id: 'ep1-q4',
                question: 'Why are workarounds (like messy spreadsheets or manual checklists) strong opportunity signals?',
                options: [
                  'They show buyers are already expending effort trying to solve an active friction.',
                  'They mean buyers dislike paying for tools.',
                  'They guarantee zero competition forever.',
                  'They require complex hardware manufacturing.',
                ],
                correctIndex: 0,
                explanation:
                  'When people patch tools together manually, it proves the pain point is real and recurring right now.',
              },
              {
                id: 'ep1-q5',
                question: 'Which question gives the most reliable truth during customer problem discovery?',
                options: [
                  '"Wouldn’t you love a platform that solves this?"',
                  '"How much would you pay me if I launched next year?"',
                  '"Can you walk me through the last time you faced this problem and what you tried?"',
                  '"Do you think my startup name sounds catchy?"',
                ],
                correctIndex: 2,
                explanation:
                  'Asking about concrete past behavior uncovers genuine urgency rather than polite compliments.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'idea-development-and-market-validation',
    title: 'Stage 02: Idea Development & Validation',
    certificateTitle: 'Certificate in Market Research & Idea Validation',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 02 track',
    credentialTier: 'Certificate of Completion',
    entrepreneurStageId: 'stage-02',
    shortDescription:
      'Turn raw concepts into focused buyer profiles, structured market and competitor research, and low-cost pre-launch demand validation.',
    fullDescription:
      'Most failed products fail not because they could not be built, but because nobody needed them urgently enough to pay. This Stage 02 course equips you to generate grounded ideas, define a sharp Ideal Customer Profile, run structured desk and interview research, benchmark competitors honestly, and validate real demand before investing serious capital.',
    category: 'Entrepreneurship',
    tags: ['Market Research', 'Idea Validation', 'Customer Discovery', 'Competitor Analysis'],
    difficulty: 'Beginner',
    rating: 4.9,
    reviewCount: 162,
    studentCount: 790,
    estimatedHours: 7,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-17',
    thumbnail: '/assets/courses/stage-02-validation.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Product Strategy Mentor, SheCodesHerWays Academy',
      bio: 'Helps aspiring founders test ideas rapidly using evidence-based customer discovery and lean validation sprints.',
    },
    whatYouWillLearn: [
      'Generate practical, high-fit business concepts from real skills and buyer workflows',
      'Define a specific Ideal Customer Profile (ICP) beyond broad demographics',
      'Combine desk research and 15-minute discovery interviews to gather reliable insights',
      'Run honest competitor matrices that expose underserved market positioning gaps',
      'Execute low-cost smoke tests, landing-page waitlists, and pre-orders',
      'Translate customer pain points into a clear Validated Idea Brief',
    ],
    modules: [
      {
        id: 'mod-ep2-1',
        title: 'Module 1: Idea Generation & Target Buyer Clarity',
        description: 'Refine ideas and pinpoint exactly who experiences the problem most intensely.',
        lessons: [
          {
            slug: 'generating-business-ideas',
            title: '1.1 Generating Business Ideas',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Use structured idea matrices rather than waiting for inspiration to generate practical concepts.',
            contentMarkdown: `## Systematic Idea Generation

Great ideas come from **recombining existing needs with better delivery**. Instead of brainstorming wildly, build a 3x3 matrix pairing *Audiences You Understand* with *Outcomes You Can Deliver*.

### Four Practical Idea Lenses

- **Unbundle**: Take one slow part of a big service and deliver it fast and clearly (e.g., LinkedIn profile makeovers instead of full career coaching).
- **Localize**: Adapt a proven international concept for local language, pricing, or cultural norms.
- **Simplify**: Replace intimidating workflows with beginner-friendly templates or guided support.
- **Productize**: Turn custom 1-on-1 favors into a fixed-scope package with a clear price.`,
            expandableTopics: [
              {
                title: 'Filtering 10 Ideas Down to Top 2',
                summary: 'Use practical constraints so you focus on winnable concepts first.',
                details: [
                  'Can you explain the outcome in one plain sentence?',
                  'Do you know at least five people who fit the buyer profile today?',
                  'Can you create a testable pilot without hiring developers or buying inventory in bulk?',
                ],
              },
            ],
          },
          {
            slug: 'identifying-target-customers',
            title: '1.2 Identifying Target Customers',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Move from "everyone" to a clear Ideal Customer Profile defined by triggers, budget, and context.',
            contentMarkdown: `## Why "Everyone" Means Nobody

When messaging tries to speak to everyone, no specific reader feels understood. Defining a sharp **first-beachhead customer** makes marketing faster, warmer, and cheaper.

### The 4-Part Ideal Customer Profile (ICP)

1. **Role & Context**: Who are they right now? (e.g., *final-year STEM students*, *home-bakery owners*, *mid-career women returning after a break*).
2. **Trigger Event**: What just happened that made this problem urgent today?
3. **Current Alternative**: What are they paying or using instead right now?
4. **Decision Criteria**: What makes them trust a solution—speed, price, warmth, credentials, or proof?`,
            expandableTopics: [
              {
                title: 'Beachhead vs. Future Expansion',
                summary: 'Starting narrow never traps you—it creates momentum.',
                details: [
                  'Amazon began strictly with book buyers before expanding into general retail.',
                  'Serving one well-defined group first lets word-of-mouth referrals travel organically.',
                ],
              },
            ],
          },
          {
            slug: 'market-research',
            title: '1.3 Market Research',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Pair fast secondary desk research with primary customer interviews to verify market depth.',
            contentMarkdown: `## Practical Market Research Without Expensive Reports

You can understand 80% of a niche in one focused weekend by combining **Primary Research** (direct conversations) and **Secondary Research** (reviews, search queries, forums).

### Two Fast Research Habits

- **Review Mining**: Read 3-star reviews on competing products, courses, or agencies—this is where honest buyers explain what is missing!
- **10-Minute Discovery Calls**: Speak with 6 to 10 people in your target group and listen for repeated exact phrases you can reuse later in your copy.`,
            expandableTopics: [
              {
                title: 'Interview Note-Taking Template',
                summary: 'Capture exact buyer quotes rather than summaries.',
                details: [
                  'Context: How they currently handle the task.',
                  'Exact Quote: Copy verbatim words they use to describe frustration.',
                  'Budget Clue: Tools or services they already pay for in this area.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-ep2-2',
        title: 'Module 2: Competitive Positioning & Demand Validation',
        description: 'Benchmark alternatives and prove buyers will take action before full buildout.',
        lessons: [
          {
            slug: 'competitor-analysis',
            title: '2.1 Competitor Analysis',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Map direct and indirect competitors to carve out a defensible value gap.',
            contentMarkdown: `## Studying Competition With Confidence

Seeing healthy competitors in your niche is **good news**—it proves buyers already spend money there. Your goal is not to copy features, but to spot **underserved segments or neglected experiences**.

### Mapping Direct vs. Indirect Alternatives

- **Direct Competitors**: Businesses offering a similar product or service to the same buyer.
- **Indirect Competitors**: Spreadsheets, YouTube playlists, agencies, or doing nothing at all.
- **Your Wedge**: Compete on focus (built specifically for emerging founders), speed (done in 48 hours), or guided clarity rather than bloated features.`,
            expandableTopics: [
              {
                title: 'Simple 5-Column Competitor Table',
                summary: 'Benchmark positioning cleanly on one page.',
                details: [
                  'Columns: Name | Target Buyer | Pricing | Core Strength | Biggest Customer Complaint.',
                  'Look for repeated complaints across two or more competitors—that is your clearest opening.',
                ],
              },
            ],
          },
          {
            slug: 'validating-your-business-idea',
            title: '2.2 Validating Your Business Idea',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Run low-cost smoke tests, pilot cohorts, and pre-orders to measure real commitment.',
            contentMarkdown: `## Commitment Is Proof; Compliments Are Not

Friends say *"Great idea!"* because they care about you. Real validation asks a buyer to invest a small piece of **time, reputation, or money**.

### Ascending Ladder of Proof

1. **Email Waitlist / Interest Form**: Do strangers leave their contact details after reading a clear one-page summary?
2. **Booked Discovery Session**: Will 5 target buyers commit 20 minutes on a calendar to explore your solution?
3. **Paid Pilot / Pre-Order**: Will 3 early adopters pay a founding rate for a manual, high-touch v1 delivered by you?`,
            expandableTopics: [
              {
                title: 'Concierge MVP Example',
                summary: 'Deliver the outcome manually before writing code or ordering bulk stock.',
                details: [
                  'Before building an automated software platform, deliver the exact result for 5 clients using Google Docs, WhatsApp, or Canva.',
                  'You earn early revenue while discovering every edge case firsthand.',
                ],
              },
            ],
          },
          {
            slug: 'understanding-customer-needs',
            title: '2.3 Understanding Customer Needs',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Map functional, emotional, and social jobs buyers hire your product or service to fulfill.',
            contentMarkdown: `## Functional, Emotional & Social Needs

Buyers never purchase features in isolation—they hire an offer to make meaningful progress in their lives.

### Three Layers of Customer Needs

- **Functional Job**: What practical task gets finished? *(e.g., launching a clean portfolio page in one weekend).*
- **Emotional Job**: How does the buyer want to feel? *(e.g., calm, prepared, confident, proud).*
- **Social Job**: How does it shape how peers, clients, or employers perceive them? *(e.g., credible, reliable, modern).*`,
            expandableTopics: [
              {
                title: 'From Friction to Delight Checklist',
                summary: 'Spot hidden anxieties that stop buyers right before checkout.',
                details: [
                  'Remove setup confusion with a quick 3-step onboarding guide.',
                  'State timelines and support expectations transparently before payment.',
                ],
              },
            ],
          },
          {
            slug: 'stage-02-assessment-quiz',
            title: '2.4 Stage 02 Final Assessment Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Test your mastery of target customer profiling, competitor analysis, and lean demand validation.',
            contentMarkdown: `## Stage 02 Assessment

Score **70% or higher** to unlock your **Certificate in Market Research & Idea Validation**.`,
            quizQuestions: [
              {
                id: 'ep2-q1',
                question: 'Why does narrowing down to a specific Ideal Customer Profile improve early growth?',
                options: [
                  'It permanently prevents serving other segments later.',
                  'It makes your messaging immediately recognizable and lowers outreach effort.',
                  'It removes the need to deliver quality work.',
                  'It guarantees zero competitor presence.',
                ],
                correctIndex: 1,
                explanation:
                  'Specific messaging resonates deeply with a clear buyer group, creating stronger conversion and referrals.',
              },
              {
                id: 'ep2-q2',
                question: 'Why are 3-star reviews on existing competitors especially valuable during market research?',
                options: [
                  'They list legal registration numbers.',
                  'They reveal balanced, specific frustrations where current solutions fall short.',
                  'They are always written by investors.',
                  'They guarantee low customer acquisition costs.',
                ],
                correctIndex: 1,
                explanation:
                  'Middle-rating reviews come from real buyers explaining both what worked and what frustrated them.',
              },
              {
                id: 'ep2-q3',
                question: 'What does seeing healthy competitors in your space usually indicate?',
                options: [
                  'The idea is impossible to enter.',
                  'Buyers already value and pay to solve this problem.',
                  'You must copy their brand name.',
                  'No market research is needed.',
                ],
                correctIndex: 1,
                explanation:
                  'Active competitors validate real willingness to pay—your opportunity is finding a focused positioning wedge.',
              },
              {
                id: 'ep2-q4',
                question: 'Which action demonstrates the strongest real-world validation of an early business idea?',
                options: [
                  'Receiving 30 likes on a social media poll from friends.',
                  'Securing 3 paying founding pilot buyers before building a complex platform.',
                  'Designing three logo variations.',
                  'Writing a 40-page internal document privately.',
                ],
                correctIndex: 1,
                explanation:
                  'Real payments or binding commitments from target buyers provide far stronger proof than casual compliments.',
              },
              {
                id: 'ep2-q5',
                question: 'In a Concierge MVP, how does a founder deliver the first version of an offer?',
                options: [
                  'By hiring an engineering agency for six months.',
                  'By delivering the promised outcome manually using lightweight tools to learn real workflows first.',
                  'By skipping customer communication altogether.',
                  'By offering lifetime free plans to everyone indefinitely.',
                ],
                correctIndex: 1,
                explanation:
                  'Manual concierge delivery validates buyer value fast and reveals real workflow needs before heavy investment.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'business-planning-and-venture-strategy',
    title: 'Stage 03: Business Planning & Strategy',
    certificateTitle: 'Certificate in Business Strategy & Venture Planning',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 03 track',
    credentialTier: 'Certificate of Completion',
    entrepreneurStageId: 'stage-03',
    shortDescription:
      'Design a clear revenue engine, complete a 9-block Business Model Canvas, craft a sharp value proposition, price profitably, and set measurable goals.',
    fullDescription:
      'Once you validate customer need, you need a coherent blueprint that connects value creation with sustainable revenue. Stage 03 turns scattered notes into strategy: selecting the right business model, building a one-page Business Model Canvas, writing a crisp operational business plan, articulating an unmistakable value proposition, setting confident margins, and managing 90-day milestones.',
    category: 'Business Strategy',
    tags: ['Business Model Canvas', 'Strategy', 'Value Proposition', 'Pricing'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 149,
    studentCount: 720,
    estimatedHours: 8,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-18',
    thumbnail: '/assets/courses/stage-03-strategy.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Strategy Mentor, SheCodesHerWays Academy',
      bio: 'Advises early-stage women-led startups on business architecture, strategic pricing, and quarterly execution.',
    },
    whatYouWillLearn: [
      'Select a sustainable revenue model across services, subscriptions, or products',
      'Map all 9 building blocks of a coherent Business Model Canvas on one sheet',
      'Write a focused, jargon-free 90-day operational business plan',
      'Craft a concise Value Proposition Statement that converts skeptical visitors',
      'Price offers using value-based anchors and healthy gross margin targets',
      'Set measurable KPIs and weekly accountability milestones',
    ],
    modules: [
      {
        id: 'mod-ep3-1',
        title: 'Module 1: Business Models & Strategic Architecture',
        description: 'Connect how your business creates, delivers, and captures value sustainably.',
        lessons: [
          {
            slug: 'creating-a-business-model',
            title: '1.1 Creating a Business Model',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Evaluate service retainers, digital products, memberships, and marketplace models to fit your venture.',
            contentMarkdown: `## Choosing Your Revenue Engine

A business model answers one essential question: **how does creating value for customers translate cleanly into sustainable cash flow?**

### Common Models for Emerging Ventures

- **Fixed-Scope Service Packages**: Clear deliverables for an agreed fee (high margin, fast cash).
- **Retainer / Recurring Care**: Monthly ongoing support (predictable revenue, deep client relationships).
- **Digital Products & Toolkits**: Templates, mini-courses, or software tools (build once, scale cleanly).
- **Hybrid Model**: Serve 1-on-1 clients early to fund productizing your repeatable playbook later.`,
            expandableTopics: [
              {
                title: 'Matching Model to Stage of Growth',
                summary: 'Avoid premature complexity in your first 6 months.',
                details: [
                  'If you need fast cash and deep learning, start with high-touch services or small cohorts.',
                  'Once you solve the same problem five times, package those steps into templates or software.',
                ],
              },
            ],
          },
          {
            slug: 'business-model-canvas',
            title: '1.2 Business Model Canvas',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Map all nine strategic blocks—from customer segments and channels to cost structure and revenue streams—on a single clear page.',
            contentMarkdown: `## The 9-Block Business Model Canvas

Instead of writing a dusty 50-page binder, high-velocity founders align their entire strategy on **one living page**:

1. **Customer Segments**: Exactly who you serve first.
2. **Value Propositions**: Why they choose you over alternatives.
3. **Channels**: How buyers discover, purchase, and receive your offer.
4. **Customer Relationships**: Self-serve, community-led, or dedicated 1-on-1 support.
5. **Revenue Streams**: How and when money enters the business.
6. **Key Activities**: Core weekly tasks that actually drive delivery and sales.
7. **Key Resources**: Skills, intellectual property, tools, and brand trust.
8. **Key Partners**: Suppliers, collaborators, or distribution allies.
9. **Cost Structure**: Fixed tools/overhead and variable delivery costs.`,
            expandableTopics: [
              {
                title: 'The Front-Stage vs. Back-Stage Check',
                summary: 'Ensure every promise on the right half is supported by the left half.',
                details: [
                  'Right Side (Value & Revenue): Segments, Value Proposition, Channels, Relationships, Revenue.',
                  'Left Side (Operations & Cost): Activities, Resources, Partners, Costs.',
                ],
              },
            ],
          },
          {
            slug: 'developing-a-business-plan',
            title: '1.3 Developing a Business Plan',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Translate your canvas into a crisp 2-page execution plan covering launch milestones and risk controls.',
            contentMarkdown: `## The Modern Lean Business Plan

A useful business plan is an **execution compass**, not a creative writing essay. Keep yours sharp, readable, and updated every quarter.

### Five Essential Sections

- **Executive Summary**: Mission, target customer, and primary offer in 5 sentences.
- **Problem & Offer**: What is broken today and how your flagship offer resolves it.
- **Go-To-Market Plan**: Exact channels and weekly outreach targets to reach your first 25 buyers.
- **Financial Snapshot**: Monthly break-even target, startup costs, and pricing tiers.
- **90-Day Roadmap**: 3 clear monthly milestones with defined completion dates.`,
            expandableTopics: [
              {
                title: 'Pre-Mortem Risk Planning',
                summary: 'Spot top blockers early and write simple backup rules.',
                details: [
                  'What if customer outreach converts slower than planned? Double follow-ups and test a smaller starter offer.',
                  'What if delivery takes twice as long? Standardize templates and restrict custom revisions.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-ep3-2',
        title: 'Module 2: Value Proposition, Pricing & Goal Setting',
        description: 'Sharpen your market positioning, set healthy prices, and track execution KPIs.',
        lessons: [
          {
            slug: 'defining-your-value-proposition',
            title: '2.1 Defining Your Value Proposition',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Communicate the exact transformation your offer delivers in one clear, memorable sentence.',
            contentMarkdown: `## Clarity Converts Faster Than Cleverness

Visitors decide within seconds whether your offer fits them. Replace vague buzzwords (*"empowering holistic synergy"*) with concrete outcomes.

### The High-Clarity Formula

> **"We help [specific customer] achieve [measurable result] without [top frustration], through [distinct method]."**

- **Weak**: *"We provide modern branding solutions."*
- **Strong**: *"We help emerging women-led lifestyle brands launch a cohesive visual identity and storefront in 14 days without agency bloat."*`,
            expandableTopics: [
              {
                title: 'Testing Your One-Liner Live',
                summary: 'Read your headline aloud to someone outside your industry.',
                details: [
                  'Ask them to repeat back who it helps and what changes after buying.',
                  'If they hesitate or guess wrong, swap abstract adjectives for plain verbs and numbers.',
                ],
              },
            ],
          },
          {
            slug: 'pricing-your-products-and-services',
            title: '2.2 Pricing Your Products and Services',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Avoid underpricing traps by combining cost floors, value anchors, and clear 3-tier packaging.',
            contentMarkdown: `## Pricing With Confidence and Healthy Margins

Underpricing drains founder energy and makes buyers doubt quality. Healthy pricing covers **direct delivery costs, your time, taxes, overhead, and profit for reinvestment**.

### Three Practical Pricing Rules

1. **Know Your Cost Floor**: Never quote below full cost + realistic hourly value.
2. **Use 3-Tier Anchoring**: Offer *Starter*, *Core (Most Popular)*, and *Complete* tiers so buyers choose **which fit**, not *whether* to buy.
3. **Price the Outcome, Not Raw Minutes**: Fast expertise that solves an expensive headache deserves higher reward than slow hourly labor.`,
            expandableTopics: [
              {
                title: 'Handling "Your Price Is Too High" Gracefully',
                summary: 'Adjust scope—never discount blindly.',
                details: [
                  'Reply calmly: "I respect your budget. To bring the investment to X, we can focus exclusively on Phase 1 deliverables this month."',
                  'This protects your hourly worth while giving budget-conscious clients a respectful path forward.',
                ],
              },
            ],
          },
          {
            slug: 'setting-business-goals',
            title: '2.3 Setting Business Goals',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Connect inspiring annual vision to trackable weekly leading indicators.',
            contentMarkdown: `## Leading Indicators vs. Lagging Results

Revenue is a **lagging indicator**—it reflects actions taken weeks earlier. Strong founders track **weekly leading indicators** they directly control.

### Balanced Weekly Founder Scorecard

- **Visibility**: Number of outreach messages, workshops, or helpful posts shipped.
- **Pipeline**: Number of discovery calls or product demos held.
- **Conversion & Delivery**: New buyers onboarded and on-time milestones shipped.
- **Retention**: Follow-ups, testimonials collected, and repeat orders.`,
            expandableTopics: [
              {
                title: '90-Day Milestone Rhythm',
                summary: 'Pick maximum 2 strategic priorities per quarter.',
                details: [
                  'Month 1: Validate and deliver to first 3–5 buyers.',
                  'Month 2: Refine onboarding and collect 3 written case stories.',
                  'Month 3: Establish a repeatable weekly customer acquisition loop.',
                ],
              },
            ],
          },
          {
            slug: 'stage-03-assessment-quiz',
            title: '2.4 Stage 03 Final Assessment Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Verify your strategy mastery across business models, the 9-block canvas, pricing, and KPI goal setting.',
            contentMarkdown: `## Stage 03 Assessment

Score **70% or higher** to unlock your **Certificate in Business Strategy & Venture Planning**.`,
            quizQuestions: [
              {
                id: 'ep3-q1',
                question: 'Which nine-block framework helps founders visualize customers, offers, channels, operations, and finances on a single page?',
                options: [
                  'Annual Tax Ledger',
                  'Business Model Canvas',
                  'Social Media Grid',
                  'Employee Handbook',
                ],
                correctIndex: 1,
                explanation:
                  'The Business Model Canvas aligns front-stage customer value with back-stage operations and finances on one living page.',
              },
              {
                id: 'ep3-q2',
                question: 'What makes a Value Proposition effective on a homepage or pitch?',
                options: [
                  'Using abstract industry buzzwords so every viewer interprets it differently.',
                  'Clearly stating who you help, the measurable outcome delivered, and your distinct approach.',
                  'Listing twenty unrelated features in tiny text.',
                  'Omitting who the product is built for.',
                ],
                correctIndex: 1,
                explanation:
                  'Specific, plain-language outcomes let the right buyer recognize fit immediately.',
              },
              {
                id: 'ep3-q3',
                question: 'When a client asks for a lower price, what is the healthiest strategic response?',
                options: [
                  'Immediately cut your rate by 50% while keeping full scope.',
                  'Adjust deliverables cleanly into a narrower Starter scope matching their budget.',
                  'Deliver rushed lower-quality work without telling them.',
                  'Stop tracking your project costs.',
                ],
                correctIndex: 1,
                explanation:
                  'Reducing scope to match budget protects your unit margins and sets clear professional boundaries.',
              },
              {
                id: 'ep3-q4',
                question: 'Which metric is a "leading indicator" under a founder’s direct weekly control?',
                options: [
                  'Outreach conversations and discovery calls completed each week',
                  'Last year’s industry growth rate',
                  'National interest rate shifts',
                  'Competitor holiday schedules',
                ],
                correctIndex: 0,
                explanation:
                  'Leading indicators measure weekly outreach and pipeline actions you control directly today.',
              },
              {
                id: 'ep3-q5',
                question: 'Why do many service founders use a hybrid model early on before launching digital products?',
                options: [
                  'Custom 1-on-1 clients fund early operations and reveal exact repeatable patterns to productize later.',
                  'Digital products cannot be sold online.',
                  'Services never require pricing.',
                  'It avoids learning customer needs.',
                ],
                correctIndex: 0,
                explanation:
                  'Working directly with early clients generates immediate cash flow and uncovers proven frameworks for future digital products.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'startup-finance-and-business-fundamentals',
    title: 'Stage 04: Finance & Business Fundamentals',
    certificateTitle: 'Certificate in Startup Finance & Unit Economics',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 04 track',
    credentialTier: 'Certificate of Completion',
    entrepreneurStageId: 'stage-04',
    shortDescription:
      'Build confident financial fluency: plan startup budgets, separate revenue from true profit, control cash flow, bootstrap smartly, and navigate compliance.',
    fullDescription:
      'Strong ventures are built on clear numbers, never guesswork. In Stage 04, you will overcome financial intimidation and gain command over essential founder finance—separating personal and business accounts, building lean launch budgets, mastering gross vs. net margins, forecasting cash flow timing, bootstrapping intelligently, and checking basic registration and IP essentials.',
    category: 'Business Finance',
    tags: ['Startup Finance', 'Unit Economics', 'Cash Flow', 'Bootstrapping', 'Compliance'],
    difficulty: 'Intermediate',
    rating: 4.8,
    reviewCount: 138,
    studentCount: 675,
    estimatedHours: 8,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-19',
    thumbnail: '/assets/courses/stage-04-finance.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Venture Finance Educator, SheCodesHerWays Academy',
      bio: 'Demystifies startup budgeting, pricing margins, and sustainable financial stewardship for women founders.',
    },
    whatYouWillLearn: [
      'Separate personal finances from business cash cleanly from Day 1',
      'Build a lean startup launch budget with clear fixed and variable line items',
      'Distinguish top-line revenue, COGS, gross margin, and net profit accurately',
      'Maintain positive weekly cash flow using milestone billing and smart expense timing',
      'Bootstrap smartly from home and evaluate grants, competitions, or capital fairly',
      'Complete a foundational business registration, tax, and brand-compliance checklist',
    ],
    modules: [
      {
        id: 'mod-ep4-1',
        title: 'Module 1: Core Financial Literacy & Unit Economics',
        description: 'Understand startup numbers plainly—from budgets to healthy profit margins.',
        lessons: [
          {
            slug: 'financial-literacy-for-entrepreneurs',
            title: '1.1 Financial Literacy for Entrepreneurs',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Establish clean money separation, weekly bookkeeping habits, and core financial vocabulary.',
            contentMarkdown: `## Your Business Needs Its Own Financial Home

Mixing personal groceries and client invoices inside one bank balance makes it impossible to tell if your venture is actually profitable.

### Day-One Money Hygiene

1. **Separate Tracking Immediately**: Use a dedicated bank account or sub-ledger exclusively for business income and expenses.
2. **Weekly 15-Minute Money Date**: Log every receipt and paid invoice every Friday so tax season never becomes a crisis.
3. **Pay Yourself Deliberately**: Even a modest scheduled owner transfer builds sustainable financial discipline.`,
            expandableTopics: [
              {
                title: 'Five Numbers Every Founder Checks Monthly',
                summary: 'No accounting degree required to track five essentials.',
                details: [
                  'Cash on hand today.',
                  'Total sales invoiced vs. actually collected.',
                  'Direct cost to deliver what you sold.',
                  'Monthly fixed tool/overhead commitments.',
                  'Outstanding invoices older than 14 days.',
                ],
              },
            ],
          },
          {
            slug: 'startup-budgeting',
            title: '1.2 Startup Budgeting',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Forecast fixed overhead, variable order costs, and break-even sales targets accurately.',
            contentMarkdown: `## Lean Startup Budgeting

Every startup rupee or dollar should either **build product proof or bring customers in the door**. Treat software subscriptions and branding extras cautiously until sales justify them.

### Fixed vs. Variable Costs

- **Fixed Costs**: Expenses you pay even with zero sales (domain name, hosting, core design tools, workspace).
- **Variable Costs**: Expenses triggered only when a customer buys (packaging, payment gateway fees, raw ingredients, subcontractor delivery).
- **Break-Even Point**: \`Fixed Monthly Costs ÷ (Price − Variable Cost per Unit)\` = exact number of sales needed each month to cover costs.`,
            expandableTopics: [
              {
                title: 'The 3-Month Runway Buffer',
                summary: 'Protect your decision calm during quiet months.',
                details: [
                  'Keep fixed monthly software below 15% of projected baseline income.',
                  'Review recurring subscriptions quarterly and cancel underused tools immediately.',
                ],
              },
            ],
          },
          {
            slug: 'understanding-revenue-and-profit',
            title: '1.3 Understanding Revenue and Profit',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Stop confusing high sales volume with healthy profit—master gross margin and unit economics.',
            contentMarkdown: `## Revenue Is Vanity; Profit Is Sanity

Selling ₹1,00,000 of goods that cost ₹92,000 to produce, ship, and market leaves only ₹8,000 before owner pay. Understanding **unit economics** ensures growth helps you instead of draining you.

### Key Margin Formulas

- **Revenue (Top Line)**: Total money collected from sales.
- **Cost of Goods Sold (COGS)**: Direct materials, shipping, or delivery labor tied to each sale.
- **Gross Profit**: \`Revenue − COGS\`.
- **Net Profit (Bottom Line)**: What remains after fixed overhead, marketing, and tax reserves.`,
            expandableTopics: [
              {
                title: 'Healthy Margin Benchmarks',
                summary: 'Know typical gross margins across different venture types.',
                details: [
                  'Digital products & courses: typically 80%–95% gross margin.',
                  'Specialized consulting & freelance services: 65%–85% gross margin.',
                  'Curated physical goods: aim for 50%–65%+ retail gross margin so marketing and shipping fit comfortably.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-ep4-2',
        title: 'Module 2: Cash Flow, Bootstrapping & Compliance',
        description: 'Keep cash healthy, fund growth wisely, and protect your brand foundation.',
        lessons: [
          {
            slug: 'cash-flow-management',
            title: '2.1 Cash Flow Management',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Prevent cash crunches by timing payables, deposits, and recurring retainers intelligently.',
            contentMarkdown: `## Timing Matters as Much as Totals

Even profitable businesses run into trouble when bills fall due on the 1st while client invoices pay on the 30th. **Cash flow management aligns when money enters and leaves.**

### Four Cash Flow Protectors

1. **Collect 50% Upfront**: Require a project deposit before reserving studio calendar slots or ordering materials.
2. **Shorten Payment Terms**: Set Net-7 or payment-on-milestone rather than vague 45-day windows.
3. **Avoid Excess Unsold Stock**: Produce or purchase inventory in tested small batches.
4. **Automate Gentle Reminders**: Send polite invoice reminders 2 days before and 2 days after due dates.`,
            expandableTopics: [
              {
                title: 'Simple 4-Week Cash Forecast',
                summary: 'Look four Fridays ahead to spot dips early.',
                details: [
                  'Starting Cash + Expected Paid Invoices − Scheduled Bills = Projected Week-End Cash.',
                  'Never get surprised by annual software renewals or quarterly tax installments.',
                ],
              },
            ],
          },
          {
            slug: 'funding-and-bootstrapping',
            title: '2.2 Funding and Bootstrapping',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Grow capital-efficiently through customer revenue, women-founder grants, and careful capital choices.',
            contentMarkdown: `## Customer Revenue Is the Best Capital

Bootstrapping means funding early growth through **personal discipline and paying customers** rather than giving away ownership prematurely.

### Smart Capital Options Beyond Equity

- **Pre-Sales & Pilot Retainers**: Fund production directly with early-bird customer deposits.
- **Women Entrepreneur Grants & Incubators**: Non-dilutive stipends, cloud credits, and university/ecosystem fellowships.
- **Reinvesting Profit Loops**: Deduct 20% of monthly net profit into a growth fund strictly for proven acquisition or better equipment.`,
            expandableTopics: [
              {
                title: 'When Outside Capital Makes Sense',
                summary: 'Wait until unit economics already work on a small scale.',
                details: [
                  'Investors amplify working models—they rarely fix broken pricing or unclear demand.',
                  'Know exactly what milestone each rupee of outside capital unlocks before applying.',
                ],
              },
            ],
          },
          {
            slug: 'introduction-to-business-compliance',
            title: '2.3 Introduction to Business Compliance',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Cover foundational registration, written client contracts, tax reserves, and brand IP protection.',
            contentMarkdown: `## Clean Foundations Protect Everything You Build

You do not need expensive legal retainers on Day 1—you just need to check five foundational boxes cleanly as revenue begins.

### Essential Founder Compliance Checklist

1. **Clear Legal Structure**: Register the appropriate sole proprietorship, MSME/LLC, or partnership entity for your country.
2. **Written Agreements**: Always define scope, payment schedule, revision limits, and IP ownership in writing.
3. **Tax Reserve Habit**: Automatically move 15%–25% of net profit into a separate tax savings pot.
4. **Domain & Brand Check**: Verify trademark and domain availability before printing packaging.
5. **Privacy Notice**: Clearly explain how website form emails or buyer details are stored.`,
            expandableTopics: [
              {
                title: '3 Clauses Every Client Agreement Needs',
                summary: 'Prevent misunderstandings kindly and professionally upfront.',
                details: [
                  'Scope & Change Requests: Clear count of deliverables and included revisions.',
                  'Deposit & Kill Fee: Non-refundable deposit protecting reserved project time.',
                  'Ownership Transfer: Final files transfer upon completion of final payment.',
                ],
              },
            ],
          },
          {
            slug: 'stage-04-assessment-quiz',
            title: '2.4 Stage 04 Final Assessment Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Check your understanding of startup budgets, revenue vs. profit, cash flow control, and compliance.',
            contentMarkdown: `## Stage 04 Assessment

Score **70% or higher** to unlock your **Certificate in Startup Finance & Unit Economics**.`,
            quizQuestions: [
              {
                id: 'ep4-q1',
                question: 'Why should founders separate business and personal finances from Day 1?',
                options: [
                  'To spend more on software.',
                  'To measure true profitability, simplify tax tracking, and protect clarity.',
                  'Because sole proprietors cannot keep spreadsheets.',
                  'To avoid invoicing clients.',
                ],
                correctIndex: 1,
                explanation:
                  'Clean separation makes cash flow, margins, and tax deductions crystal clear.',
              },
              {
                id: 'ep4-q2',
                question: 'How is Gross Profit calculated?',
                options: [
                  'Total social media followers × product price',
                  'Total Revenue minus Cost of Goods Sold (direct delivery costs)',
                  'Cash in bank plus unpaid invoices',
                  'Fixed costs minus revenue',
                ],
                correctIndex: 1,
                explanation:
                  'Gross Profit equals Revenue minus the direct variable costs required to produce or deliver the offer.',
              },
              {
                id: 'ep4-q3',
                question: 'Which practice directly improves business cash flow stability?',
                options: [
                  'Collecting 50% upfront deposits and setting shorter milestone payment terms.',
                  'Allowing customers to pay whenever convenient with no invoice dates.',
                  'Ordering three years of packaging inventory before your first sale.',
                  'Mixing personal rent and supplier payments into one unplanned pot.',
                ],
                correctIndex: 0,
                explanation:
                  'Upfront deposits and prompt milestone billing bring cash in before you shoulder full delivery expenses.',
              },
              {
                id: 'ep4-q4',
                question: 'What does "bootstrapping" mean for an early-stage founder?',
                options: [
                  'Hiring a large agency before validation.',
                  'Building leanly using personal discipline, customer revenue, and reinvested profit without giving up equity.',
                  'Ignoring legal compliance completely.',
                  'Offering every service for free permanently.',
                ],
                correctIndex: 1,
                explanation:
                  'Bootstrapping keeps founders independent and grounded in real customer revenue.',
              },
              {
                id: 'ep4-q5',
                question: 'Why is setting aside 15%–25% of net profit into a separate tax pot a strong founder habit?',
                options: [
                  'It increases fixed software overhead.',
                  'It ensures upcoming tax obligations never wipe out operating cash unexpectedly.',
                  'It eliminates the need for invoices.',
                  'It replaces the need for contracts.',
                ],
                correctIndex: 1,
                explanation:
                  'Reserving tax funds continuously keeps your operating cash balance honest.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'branding-digital-marketing-and-sales',
    title: 'Stage 05: Branding, Marketing & Sales',
    certificateTitle: 'Certificate in Brand Identity & Digital Marketing',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 05 track',
    credentialTier: 'Certificate of Completion',
    entrepreneurStageId: 'stage-05',
    shortDescription:
      'Create a memorable brand identity, launch a high-converting website, grow organic social & content channels, and close loyal customers ethically.',
    fullDescription:
      'Great products deserve to be seen, understood, and trusted. Stage 05 walks you step by step through modern brand building and organic customer acquisition: defining visual and verbal brand identity, structuring a clear business website, executing social and content marketing engines, understanding digital marketing fundamentals, winning your first 100 customers, and nurturing repeat-buyer relationships.',
    category: 'Marketing & Growth',
    tags: ['Brand Identity', 'Digital Marketing', 'Social Media', 'Website', 'Sales'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 194,
    studentCount: 940,
    estimatedHours: 9,
    priceLabel: 'Free',
    featured: false,
    publishedAt: '2026-04-20',
    thumbnail: '/assets/courses/stage-05-branding.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Brand Growth Mentor, SheCodesHerWays Academy',
      bio: 'Coaches women-led brands on authentic visual storytelling, landing page clarity, and respectful customer conversion.',
    },
    whatYouWillLearn: [
      'Craft a cohesive Brand Kit (voice, color palette, typography, and visual mood)',
      'Structure and publish a clean, conversion-focused business website',
      'Design a sustainable Social Media Marketing rhythm tailored to your buyers',
      'Build trust through educational storytelling and Content Marketing pillars',
      'Apply core Digital Marketing fundamentals across SEO, landing copy, and email',
      'Run systematic Customer Acquisition and supportive, relationship-driven sales',
    ],
    modules: [
      {
        id: 'mod-ep5-1',
        title: 'Module 1: Brand Identity & Digital Presence',
        description: 'Build an unmistakable visual identity, clear website, and consistent content engine.',
        lessons: [
          {
            slug: 'creating-your-brand-identity',
            title: '1.1 Creating Your Brand Identity',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Unite brand values, voice, typography, and palette into a repeatable Brand Kit.',
            contentMarkdown: `## A Brand Is How People Feel Before They Buy

Branding is far more than a pretty logo—it is the **consistent promise** reflected across your captions, website, packaging, and customer replies.

### Your One-Page Brand Kit

- **Brand Voice**: Choose 3 adjectives (e.g., *Warm, Crisp, Grounded*).
- **Color System**: 1 Primary anchor color, 1 Soft background tint, 1 Dark readable ink color.
- **Typography Pair**: 1 Editorial/Headline font + 1 Clean legible body font.
- **Signature Visual Style**: Consistent photography lighting and generous whitespace.`,
            expandableTopics: [
              {
                title: 'Avoiding Generic Look-Alike Branding',
                summary: 'Let authentic values shine through simple choices.',
                details: [
                  'Limit fonts to two maximum across every social graphic and slide deck.',
                  'Include real founder stories and behind-the-scenes craft photos.',
                ],
              },
            ],
          },
          {
            slug: 'building-a-business-website',
            title: '1.2 Building a Business Website',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Structure your hero section, proof blocks, offer breakdown, and lead capture without technical overwhelm.',
            contentMarkdown: `## Your Website Is Your 24/7 Digital Storefront

Social algorithms change every quarter—your **website is digital real estate you own**. Every landing page needs a clear 5-section vertical flow:

### High-Converting 5-Section Page Flow

1. **Above-the-Fold Hero**: Clear headline stating what you do + who it helps + 1 visible primary button.
2. **Problem & Empathy**: Show buyers you understand their everyday bottleneck.
3. **Offer & Deliverables**: Plain breakdown of what happens when they enroll or order.
4. **Proof & Trust**: Real testimonials, metrics, sample previews, or founder credentials.
5. **Simple CTA / Lead Form**: Name, email, or WhatsApp link with instant confirmation.`,
            expandableTopics: [
              {
                title: 'Mobile-First 10-Second Audit',
                summary: 'Test your live website on a phone before sharing.',
                details: [
                  'Does the main headline fit cleanly without clipping?',
                  'Is the primary button reachable in one thumb scroll?',
                  'Do all links, forms, and images load cleanly under 3 seconds?',
                ],
              },
            ],
          },
          {
            slug: 'social-media-marketing',
            title: '1.3 Social Media Marketing',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Pick 1–2 primary platforms where your ideal buyers spend time and publish with intention.',
            contentMarkdown: `## Depth Beats Being Everywhere Exhausted

You do not need daily dances on five networks to grow a real business. Choose **one primary discovery channel** (Instagram, LinkedIn, or YouTube) plus **one community touchpoint**.

### Balanced Weekly Post Mix (3–4 Posts/Week)

- **Teach (1x)**: Carousel or checklist solving a bite-sized buyer question.
- **Prove (1x)**: Behind-the-scenes process, client result, or before-and-after.
- **Connect (1x)**: Founder perspective, lesson learned, or community story.
- **Invite (1x)**: Direct, clear invitation to book a call or visit your offer page.`,
            expandableTopics: [
              {
                title: 'Turning Comments Into Conversations',
                summary: 'Engagement happens in replies, not just broadcasts.',
                details: [
                  'Spend 15 focused minutes replying thoughtfully to comments and peer posts right after publishing.',
                  'End helpful posts with one genuine question rather than generic engagement bait.',
                ],
              },
            ],
          },
          {
            slug: 'content-marketing',
            title: '1.4 Content Marketing',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Create searchable articles, guides, and stories that educate buyers and build compounding authority.',
            contentMarkdown: `## Content Marketing Builds Assets That Compound

While social posts fade in 24 hours, **blog posts, tutorials, email newsletters, and downloadable checklists** continue bringing qualified readers for months.

### The Content Repurposing Pyramid

1. Write **one 700-word helpful guide** answering a top customer question.
2. Pull **3 key takeaways** into a LinkedIn post or Instagram carousel.
3. Record **one 45-second video tip** summarizing the core insight.
4. Link everything neatly back to your website resource or offer page.`,
            expandableTopics: [
              {
                title: 'Four Storytelling Hooks That Build Trust',
                summary: 'Keep introductions grounded and human.',
                details: [
                  '"3 mistakes I made when launching my first..."',
                  '"How [Client/Case] solved [Problem] in [Timeframe] without [Pain]."',
                  '"If I were starting from scratch today, here is my exact first week..."',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-ep5-2',
        title: 'Module 2: Acquisition Funnels & Relationship Selling',
        description: 'Connect digital touchpoints into reliable customer acquisition and loyal repeat buyers.',
        lessons: [
          {
            slug: 'digital-marketing-fundamentals',
            title: '2.1 Digital Marketing Fundamentals',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Understand search intent (SEO), lead magnets, email nurturing, and basic conversion metrics.',
            contentMarkdown: `## Connecting Awareness to Action

Digital marketing works cleanly when every step leads naturally to the next:

### The 4-Stage Digital Funnel

1. **Discover**: Search engines (SEO), Pinterest, Instagram, LinkedIn, or referrals introduce new readers.
2. **Capture**: A useful free checklist, sample chapter, or quiz invites them onto your email list.
3. **Nurture**: Short, genuinely helpful emails build familiarity over 1–3 weeks.
4. **Convert**: A clear, honest offer invitation gives ready readers an effortless next step.`,
            expandableTopics: [
              {
                title: 'Beginner SEO Wins for Small Businesses',
                summary: 'Help searchers find your pages organically.',
                details: [
                  'Put exact customer phrases in your page title, H1 heading, and URL slug.',
                  'Write clear image alt text and answer real FAQs on your offer page.',
                ],
              },
            ],
          },
          {
            slug: 'customer-acquisition',
            title: '2.2 Customer Acquisition',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Win your first 10–100 paying customers through warm outreach, partnerships, and social proof.',
            contentMarkdown: `## Winning Your First 100 Customers Without Ad Burn

Paid ads multiply what already converts—they rarely rescue an unproven pitch. Early customer acquisition relies on **human proximity and clear proof**.

### High-Trust Acquisition Channels

- **Warm Network Announcements**: Share clearly what you launched and who it helps across personal contacts.
- **Micro-Partnerships**: Host a free 30-minute workshop for an aligned community, college club, or peer newsletter.
- **Direct Thoughtful Outreach**: Send personalized 3-sentence notes offering a practical sample or audit—zero copy-paste spam.`,
            expandableTopics: [
              {
                title: 'Calculating Simple Acquisition Health',
                summary: 'Know what it takes to welcome one new buyer.',
                details: [
                  'Track outreach attempts → replies → discovery calls → closed buyers.',
                  'Improving your follow-up rate often doubles sales faster than chasing twice as many strangers.',
                ],
              },
            ],
          },
          {
            slug: 'sales-and-customer-relationships',
            title: '2.3 Sales and Customer Relationships',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Run calm, consultative sales conversations and turn first-time buyers into lifelong advocates.',
            contentMarkdown: `## Ethical Sales Is Guided Clarity

Great selling feels like **helping a buyer make a confident decision**, never pressuring someone who is not a fit.

### The 4-Step Consultative Sales Call

1. **Listen First**: Ask what goal brought them here and what they have tried so far.
2. **Diagnose Honest Fit**: Reflect back their priority—if your offer is not right, say so kindly.
3. **Present the Path**: Explain timeline, deliverables, and price calmly without rushing.
4. **Clear Next Step**: Send a summary note with the exact link or invoice within 2 hours.

### Post-Sale Care Creates Referrals

Delight buyers in the first 48 hours with a warm welcome message, clear milestones, and a thoughtful check-in after delivery.`,
            expandableTopics: [
              {
                title: 'Turning Happy Customers Into Word-of-Mouth Champions',
                summary: 'Ask for testimonials right when the win feels fresh.',
                details: [
                  'Ask two specific prompts: "What hesitated you before starting?" and "What feels easier today?"',
                  'Share client stories (with permission) to reassure future buyers.',
                ],
              },
            ],
          },
          {
            slug: 'stage-05-assessment-quiz',
            title: '2.4 Stage 05 Final Assessment Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Test your command of brand identity, website flow, content marketing, and ethical sales.',
            contentMarkdown: `## Stage 05 Assessment

Score **70% or higher** to unlock your **Certificate in Brand Identity & Digital Marketing**.`,
            quizQuestions: [
              {
                id: 'ep5-q1',
                question: 'What belongs in a clean, cohesive Brand Kit for an emerging venture?',
                options: [
                  'Seven unrelated display fonts and fifteen bright neon colors.',
                  'Brand voice adjectives, 1 primary + 2 supporting colors, 2 complementary fonts, and photo guidelines.',
                  'Only a tiny icon with zero written voice guidelines.',
                  'Copying a competitor’s exact wording.',
                ],
                correctIndex: 1,
                explanation:
                  'Restraint in color, typography, and voice creates instant visual trust across all channels.',
              },
              {
                id: 'ep5-q2',
                question: 'What is the main job of the top hero section of a business website?',
                options: [
                  'Hide what the business sells behind abstract slogans.',
                  'State clearly what you offer, who it helps, and offer one visible primary action.',
                  'Force visitors to read five paragraphs before seeing any button.',
                  'Display automatic popups blocking the headline.',
                ],
                correctIndex: 1,
                explanation:
                  'Clarity above the fold ensures visitors immediately understand your relevance.',
              },
              {
                id: 'ep5-q3',
                question: 'How does the Content Repurposing Pyramid save creator hours each week?',
                options: [
                  'It deletes old posts automatically.',
                  'One deep guide is adapted cleanly into carousels, short videos, and newsletter takeaways.',
                  'It requires filming different unrelated topics every hour.',
                  'It replaces website links.',
                ],
                correctIndex: 1,
                explanation:
                  'Repurposing extends the reach of your strongest ideas across formats without creative burnout.',
              },
              {
                id: 'ep5-q4',
                question: 'Why should early-stage founders focus on warm outreach and micro-partnerships before heavy paid ads?',
                options: [
                  'Human conversations validate messaging and build proof before scaling ad budgets.',
                  'Websites cannot accept visitors without paid ads.',
                  'Paid ads prohibit testimonials.',
                  'Partnerships require zero communication.',
                ],
                correctIndex: 0,
                explanation:
                  'Direct outreach refines what buyers actually respond to so future ad spend works much harder.',
              },
              {
                id: 'ep5-q5',
                question: 'What defines consultative, ethical selling?',
                options: [
                  'Talking nonstop without letting the buyer share their goals.',
                  'Listening first, confirming honest fit, explaining price calmly, and caring well after purchase.',
                  'Using fake countdown timers on every message.',
                  'Refusing to answer timeline questions.',
                ],
                correctIndex: 1,
                explanation:
                  'Listening and honest fit diagnosis build lasting customer trust and organic referrals.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'ai-powered-entrepreneurship-and-automation',
    title: 'Stage 06: AI-Powered Entrepreneurship',
    certificateTitle: 'Certificate in Applied AI & Business Automation',
    certificateSubtitle: 'Awarded through the Entrepreneur Path · Stage 06 track',
    credentialTier: 'Certificate of Completion',
    entrepreneurStageId: 'stage-06',
    shortDescription:
      'Leverage ChatGPT, Gemini, no-code platforms, and smart workflow automation to research faster, run lean operations, and launch AI-enabled products.',
    fullDescription:
      'Modern solo founders and lean teams accomplish what once required entire departments by pairing sharp human judgment with applied AI and no-code automation. Stage 06 gives you an immediately actionable playbook: strategic AI prompting with Gemini and ChatGPT, faster market synthesis, business planning workflows, ethical brand content acceleration, no-code app builders, automated back-office workflows, and designing AI-powered products and micro-services.',
    category: 'AI & Automation',
    tags: ['Applied AI', 'Gemini & ChatGPT', 'No-Code', 'Automation', 'AI Products'],
    difficulty: 'Intermediate',
    rating: 4.9,
    reviewCount: 228,
    studentCount: 1140,
    estimatedHours: 10,
    priceLabel: 'Free',
    featured: true,
    publishedAt: '2026-04-22',
    thumbnail: '/assets/courses/stage-06-ai-business.jpg',
    instructor: {
      name: 'SheCodesHerWays Teams',
      role: 'Founder & Applied AI Educator, SheCodesHerWays Academy',
      bio: 'Equips women entrepreneurs with practical AI workflows, no-code tools, and human-centered automation.',
    },
    whatYouWillLearn: [
      'Spot high-ROI business workflows where AI saves 5–10 hours weekly safely',
      'Prompt ChatGPT and Gemini using structured Role–Context–Task–Format frameworks',
      'Synthesize competitor notes, reviews, and market interviews quickly with AI',
      'Draft business plans, SOPs, and customer onboarding scripts without losing accuracy',
      'Use no-code and low-code tools to launch portals, forms, and client apps fast',
      'Automate repetitive lead, form, and workspace pipelines and prototype AI-powered products',
    ],
    modules: [
      {
        id: 'mod-ep6-1',
        title: 'Module 1: AI Fluency & Founder Operations',
        description: 'Pair human judgment with structured prompting for strategy and market research.',
        lessons: [
          {
            slug: 'introduction-to-ai-for-entrepreneurs',
            title: '1.1 Introduction to AI for Entrepreneurs',
            durationMinutes: 20,
            type: 'lesson',
            summary:
              'Understand where generative AI excels for small businesses—and where human judgment must stay in charge.',
            contentMarkdown: `## AI as Your Co-Founder, Never Your Autopilot

Generative AI multiplies **speed, drafting, and pattern synthesis**. However, **taste, empathy, truth-checking, and final accountability** always belong to you as the founder.

### Three Safe Starting Rules

1. **Keep Private Client Data Out**: Anonymize customer names, budgets, and sensitive records before pasting into public prompts.
2. **Verify Claims & Stats**: Treat AI numbers as starting hypotheses until verified against primary sources.
3. **Automate Bottlenecks, Not Relationships**: Use AI to prep drafts faster so you spend *more* human warmth with real customers.`,
            expandableTopics: [
              {
                title: 'High-Leverage vs. Low-Value AI Tasks',
                summary: 'Focus AI where blank-page friction wastes founder hours.',
                details: [
                  'Great uses: Interview synthesis, SOP drafting, email outline variations, FAQ structuring.',
                  'Human-led zones: Pricing judgment, heartfelt apologies, final legal commitments, brand taste.',
                ],
              },
            ],
          },
          {
            slug: 'using-chatgpt-and-gemini-for-business',
            title: '1.2 Using ChatGPT and Gemini for Business',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Use the R-C-T-F prompting framework across Gemini and ChatGPT to get executive-grade business output.',
            contentMarkdown: `## Stop Writing Vague One-Line Prompts

Generic prompts produce generic fluff. Structured context turns Gemini and ChatGPT into sharp strategic thinking partners.

### The R-C-T-F Prompting Formula

- **Role**: *"Act as a lean startup operations strategist..."*
- **Context**: *"I run an online handmade candle brand selling to urban gifting buyers in India..."*
- **Task**: *"Create 3 holiday bundle offers with distinct price anchors..."*
- **Format & Guardrails**: *"Present as a comparison table under 250 words using warm, crisp language with zero jargon."*

> Save your best business context in a reusable **Founder Master Prompt** you paste into new chats in two seconds.`,
            expandableTopics: [
              {
                title: 'Iterative Critique Prompting',
                summary: 'Ask the model to challenge your blind spots before finalizing.',
                details: [
                  'Follow up with: "Play a skeptical first-time customer and list 4 objections to this page."',
                  'Ask: "Rewrite this email at half the word count while keeping the warmth."',
                ],
              },
            ],
          },
          {
            slug: 'ai-powered-market-research',
            title: '1.3 AI-Powered Market Research',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Turn raw interview transcripts, customer reviews, and competitor notes into structured positioning insights.',
            contentMarkdown: `## Turning Messy Notes Into Clear Patterns

After interviewing eight potential buyers or gathering 40 competitor reviews, organizing every detail manually takes hours. AI can cluster themes cleanly in seconds.

### Practical Research Workflow

1. **Paste Anonymized Notes**: Group interview answers or public product reviews (removing personal names).
2. **Cluster Pain Themes**: Ask AI to rank the top 5 repeated frustrations with verbatim customer quotes.
3. **Spot Unmet Gaps**: Ask what existing products consistently ignore for your exact buyer persona.`,
            expandableTopics: [
              {
                title: 'Prompt Pattern for Review Mining',
                summary: 'Extract buyer vocabulary you can reuse in headlines.',
                details: [
                  '"Analyze these 25 3-star reviews. Group complaints into Delivery, Quality, Support, and Clarity, and list the exact emotional phrases buyers used."',
                ],
              },
            ],
          },
          {
            slug: 'ai-for-business-planning',
            title: '1.4 AI for Business Planning',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Draft SOPs, 90-day operational roadmaps, risk checklists, and onboarding playbooks accurately.',
            contentMarkdown: `## Accelerating Strategy & Repeatable SOPs

As your business grows, writing down **Standard Operating Procedures (SOPs)** frees your brain and makes hiring or delegating painless.

### Building Clean Operations With AI

- **90-Day Launch Plans**: Convert your Business Model Canvas into weekly milestones and checklists.
- **Voice-Memo to SOP**: Record yourself explaining how you pack orders or onboard a client, transcribe it, and ask AI to turn it into a numbered checklist.
- **Scenario Stress-Testing**: Ask Gemini to model Best-Case, Base-Case, and Conservative cash scenarios from your cost numbers.`,
            expandableTopics: [
              {
                title: 'Founder Weekly Review Prompt',
                summary: 'Close every Friday in 10 minutes with clarity.',
                details: [
                  'Paste your completed tasks and open blockers; ask AI to draft your Top 3 Monday priorities and polite client follow-up emails.',
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'mod-ep6-2',
        title: 'Module 2: AI Marketing, No-Code Systems & Product Building',
        description: 'Scale content authentically, wire no-code automations, and ship AI-enabled offers.',
        lessons: [
          {
            slug: 'ai-content-creation-and-marketing',
            title: '2.1 AI Content Creation and Marketing',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Multiply content output across posts, newsletters, and scripts while keeping your authentic human voice.',
            contentMarkdown: `## Keeping Your Human Voice in an AI-Crowded Feed

Readers scroll instantly past stiff, robotic AI clichés (*"In today's fast-paced digital landscape..."*). The secret is giving AI **your real stories and strict style examples** first.

### The Voice-Locked Content Loop

1. Provide **2 writing samples** you genuinely wrote yourself and ask AI to study your sentence length and tone.
2. Share **1 real experience or customer win** from this week.
3. Generate **3 hook options and a clean outline**, then edit the final lines aloud so every word sounds unmistakably like you.`,
            expandableTopics: [
              {
                title: 'Words to Ban From AI Marketing Drafts',
                summary: 'Add a quick negative constraint list to every content prompt.',
                details: [
                  'Avoid overused openers: "Delve", "Tapestry", "Unleash", "Game-changer", "Fast-paced world".',
                  'Replace abstract hype with specific examples, numbers, and everyday language.',
                ],
              },
            ],
          },
          {
            slug: 'no-code-and-low-code-business-tools',
            title: '2.2 No-Code and Low-Code Business Tools',
            durationMinutes: 22,
            type: 'lesson',
            summary:
              'Assemble landing pages, client portals, booking calendars, and directories without waiting months for custom software.',
            contentMarkdown: `## Launch Systems in Days Using Modern No-Code

Today’s founders build entire digital operations using modular visual tools that snap together cleanly:

### Essential No-Code Stack by Function

- **Websites & Landing Pages**: Framer, Webflow, Carrd, or WordPress.
- **Databases & Client Portals**: Notion, Airtable, Softr, or Glide.
- **Forms, Intake & Payments**: Tally, Typeform, Stripe, or Razorpay links.
- **Rapid App Prototyping**: AI-assisted builders for interactive calculators, lead tools, and micro-apps.`,
            expandableTopics: [
              {
                title: 'Rule of Simplest Viable Tool',
                summary: 'Choose tools your team can maintain effortlessly.',
                details: [
                  'If a clean Tally form + Notion table works today, ship with it before building custom backends.',
                ],
              },
            ],
          },
          {
            slug: 'ai-automation-for-small-businesses',
            title: '2.3 AI Automation for Small Businesses',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Connect triggers, AI summarization, and clean alerts across forms, email, and spreadsheets using Zapier or Make.',
            contentMarkdown: `## Automate Repetitive Busywork Safely

Every workflow automation follows one simple rule: **Trigger → Process / AI Step → Action**.

### Three High-ROI Small Business Automations

1. **Smart Lead Triage**: *New Inquiry Form Submitted* → *AI summarizes need & drafts polite reply* → *Saved to CRM sheet & Slack/Email alert*.
2. **Meeting Note Digest**: *Call Transcript Saved* → *AI extracts action items & deadlines* → *Drafts client recap email for your 1-click approval*.
3. **Testimonial Collector**: *Project Marked Complete* → *Sends gentle 2-question feedback form 3 days later*.`,
            expandableTopics: [
              {
                title: 'Always Keep a "Human-in-the-Loop" Draft Gate',
                summary: 'Review automated customer emails before external send.',
                details: [
                  'Have automations save drafts or notify you first rather than emailing VIP clients unseen.',
                ],
              },
            ],
          },
          {
            slug: 'building-ai-powered-products-and-services',
            title: '2.4 Building AI-Powered Products and Services',
            durationMinutes: 24,
            type: 'lesson',
            summary:
              'Design, prototype, and package modern AI-enabled micro-tools, assistants, and hybrid services.',
            contentMarkdown: `## From Using AI Internally to Offering AI-Enabled Value

Once you use AI workflows daily, you can package that leverage into **high-margin products and services** for your customers.

### Three Practical AI Product Formats

- **AI-Enhanced Service Delivery**: Deliver brand audits, resume rewrites, or localization research in 48 hours instead of two weeks by pairing your expert taste with AI speed.
- **Focused Micro-Tools & Calculators**: Build lightweight web utilities solving one specific calculation, checklist, or content prep workflow.
- **Guided Industry Playbooks**: Sell curated prompt libraries, workspace templates, and training workshops tailored to a specific profession (e.g., boutique educators, wellness founders, or freelancers).`,
            expandableTopics: [
              {
                title: '4-Step AI Micro-Product Launch Checklist',
                summary: 'Validate utility before polishing extra features.',
                details: [
                  'Pick one tedious 45-minute task buyers hate doing manually.',
                  'Build a clean single-screen prototype tested with 5 real users.',
                  'Check output quality edge cases and add transparent user instructions.',
                ],
              },
            ],
          },
          {
            slug: 'stage-06-assessment-quiz',
            title: '2.5 Stage 06 Final Assessment Quiz',
            durationMinutes: 12,
            type: 'quiz',
            summary:
              'Verify your readiness in structured AI prompting, research synthesis, no-code systems, and business automation.',
            contentMarkdown: `## Stage 06 Assessment

Score **70% or higher** to unlock your **Certificate in Applied AI & Business Automation**.`,
            quizQuestions: [
              {
                id: 'ep6-q1',
                question: 'Which four elements belong in the R-C-T-F prompting framework?',
                options: [
                  'Randomness, Complexity, Time, Fonts',
                  'Role, Context, Task, Format & Guardrails',
                  'Revenue, Cost, Taxes, Finance',
                  'Reach, Clicks, Tags, Followers',
                ],
                correctIndex: 1,
                explanation:
                  'Giving the AI a clear Role, business Context, exact Task, and output Format produces tailored, usable results.',
              },
              {
                id: 'ep6-q2',
                question: 'What privacy rule must founders follow before pasting customer notes into general AI chats?',
                options: [
                  'Include full bank numbers for accuracy.',
                  'Remove or anonymize private personal names, contact info, and confidential client records.',
                  'Publish customer transcripts publicly.',
                  'Skip reading AI summaries.',
                ],
                correctIndex: 1,
                explanation:
                  'Anonymizing sensitive identifiers protects client trust and data privacy.',
              },
              {
                id: 'ep6-q3',
                question: 'How do you keep AI-assisted content sounding authentically human rather than generic?',
                options: [
                  'Use cliché openers like "In today’s fast-paced digital landscape."',
                  'Supply your own real stories, two writing samples, and edit the final lines aloud.',
                  'Copy raw drafts without reading them.',
                  'Hide what your product actually does.',
                ],
                correctIndex: 1,
                explanation:
                  'Feeding real experience and voice examples while adding a quick human edit preserves genuine connection.',
              },
              {
                id: 'ep6-q4',
                question: 'What is the safest design for a customer-facing AI workflow automation?',
                options: [
                  'Send unreviewed automated replies to angry customers.',
                  'Include a human-in-the-loop draft review gate before external VIP messages send.',
                  'Delete original form submissions automatically.',
                  'Ignore broken trigger alerts.',
                ],
                correctIndex: 1,
                explanation:
                  'Automating prep and draft creation while keeping human review for external messages delivers speed without mistakes.',
              },
              {
                id: 'ep6-q5',
                question: 'What makes a compelling AI-powered micro-product or hybrid service for small business buyers?',
                options: [
                  'Adding complex AI jargon with no clear use case.',
                  'Pairing human expertise with AI speed to finish one painful 45-minute task cleanly and reliably.',
                  'Replacing every customer support channel with error messages.',
                  'Requiring users to study machine learning theory first.',
                ],
                correctIndex: 1,
                explanation:
                  'Buyers gladly pay for clean, reliable outcomes that save real time—not complexity for its own sake.',
              },
            ],
          },
        ],
      },
    ],
  },
];
