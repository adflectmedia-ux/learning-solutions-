import {
  Bot,
  Briefcase,
  Code2,
  Compass,
  FolderGit2,
  Handshake,
  Laptop,
  MessageSquare,
  Palette,
  ShieldCheck,
  TrendingUp,
  Video,
  Wallet,
  Globe,
  type LucideIcon,
} from 'lucide-react';

export const BRAND = {
  name: 'ADFLECT',
  fullName: 'ADFLECT Learning Solutions',
  businessVertical: 'ADFLECT Business Solutions',
  phoneDisplay: '+91 8928282005',
  phoneHref: 'tel:+918928282005',
  email: 'adflectmedia@gmail.com',
  emailHref: 'mailto:adflectmedia@gmail.com',
  whatsappChannel: 'https://whatsapp.com/channel/0029VbD6VabId7nQh1pbPQ2W',
  whatsappDirect:
    'https://wa.me/918928282005?text=Hi%20ADFLECT%20Team%2C%20I%20would%20like%20to%20enquire%20about%20your%20learning%20programs.',
} as const;

export const GENERATED_IMAGES = {
  heroStudio: '/src/assets/images/hero_adflect_studio_1798630931222.jpg',
  learningCollab: '/src/assets/images/learning_collaboration_1798630932099.jpg',
  portfolioAi: '/src/assets/images/portfolio_ai_automation_1798630930147.jpg',
  portfolioWeb: '/src/assets/images/portfolio_web_dev_1798630929433.jpg',
  portfolioMarketing: '/src/assets/images/portfolio_digital_marketing_1798630931358.jpg',
  portfolioBranding: '/src/assets/images/portfolio_branding_1798630931240.jpg',
} as const;

export type ModuleCategory = 'All' | 'AI & Tech' | 'Growth & Media' | 'Business & Career';

export interface CourseModule {
  id: string;
  index: string;
  title: string;
  category: Exclude<ModuleCategory, 'All'>;
  format: string;
  duration: string;
  icon: LucideIcon;
  shortDescription: string;
  overview: string;
  skillsCovered: string[];
  tools: string[];
  projectDeliverable: string;
}

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'ai-agentic-ai',
    index: '01',
    title: 'Artificial Intelligence & Agentic AI',
    category: 'AI & Tech',
    format: 'Practical Lab',
    duration: '6 Weeks',
    icon: Bot,
    shortDescription:
      'Design prompt systems, automated AI workflows, and multi-step autonomous agents for real business tasks.',
    overview:
      'Move past basic prompting into practical AI implementation. Learn how modern businesses deploy custom knowledge workflows, autonomous task pipelines, and AI-assisted research systems.',
    skillsCovered: [
      'Structured prompt engineering & evaluation',
      'Building multi-step agentic workflows with tool use',
      'Automating content, support, and lead qualification',
      'Integrating AI safely into client operations',
    ],
    tools: ['Gemini API', 'n8n / Make', 'Python Basics', 'RAG Pipelines'],
    projectDeliverable: 'Deploy a working AI business workflow agent connected to a live intake sheet and summary report.',
  },
  {
    id: 'web-app-development',
    index: '02',
    title: 'Web & App Development',
    category: 'AI & Tech',
    format: 'Live Builds',
    duration: '8 Weeks',
    icon: Globe,
    shortDescription:
      'Build responsive, production-ready websites and web applications using modern frontend and backend stacks.',
    overview:
      'Understand interface architecture, component thinking, responsive layouts, database connectivity, and deployment workflows modeled on real client builds at ADFLECT Business Solutions.',
    skillsCovered: [
      'Semantic HTML, Tailwind CSS & responsive grid systems',
      'Component-driven UI with React and TypeScript',
      'Databases, authentication, and REST APIs',
      'Performance optimization and cloud deployment',
    ],
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Firebase'],
    projectDeliverable: 'Ship a complete mobile-first business web application with live database persistence.',
  },
  {
    id: 'digital-marketing',
    index: '03',
    title: 'Digital Marketing',
    category: 'Growth & Media',
    format: 'Campaign Lab',
    duration: '6 Weeks',
    icon: TrendingUp,
    shortDescription:
      'Plan, launch, and optimize search, social media, and performance campaigns tied to measurable revenue.',
    overview:
      'Go beyond theory by dissecting live acquisition funnels. Master audience positioning, ad creative testing, organic SEO content plans, and conversion analytics.',
    skillsCovered: [
      'Search engine optimization & content clusters',
      'Meta & Google Ads funnel structuring',
      'Social media growth and distribution calendars',
      'Analytics reporting, CTR, CPA, and ROI tracking',
    ],
    tools: ['Meta Ads Manager', 'Google Analytics', 'Search Console', 'Canva / Figma'],
    projectDeliverable: 'Create a 30-day acquisition campaign plan with ad copy, funnel map, and KPI dashboard.',
  },
  {
    id: 'earn-online-freelancing',
    index: '04',
    title: 'Earn Money Online & Freelancing',
    category: 'Business & Career',
    format: 'Execution Sprint',
    duration: '4 Weeks',
    icon: Laptop,
    shortDescription:
      'Package your skills into clear service offers, win international clients, and build repeatable online income.',
    overview:
      'Turn practical skills into sustainable independent revenue. Learn how to position your niche, craft proposals that convert, price projects confidently, and deliver smooth client handoffs.',
    skillsCovered: [
      'Service packaging, offer positioning & pricing tiers',
      'Outbound pitching and proposal frameworks',
      'Client onboarding, contracts, and scope management',
      'Retention systems and referral generation',
    ],
    tools: ['Upwork / LinkedIn', 'Notion CRM', 'Stripe / Razorpay', 'Loom'],
    projectDeliverable: 'Publish a polished service offer deck, profile overhaul, and live outbound outreach sequence.',
  },
  {
    id: 'graphic-designing',
    index: '05',
    title: 'Graphic Designing',
    category: 'Growth & Media',
    format: 'Design Studio',
    duration: '5 Weeks',
    icon: Palette,
    shortDescription:
      'Craft visual brand systems, social media creatives, pitch decks, and conversion-focused marketing graphics.',
    overview:
      'Build sharp visual taste grounded in typography, hierarchy, spacing, and color theory. Produce crisp assets that look like they came straight out of a top creative agency.',
    skillsCovered: [
      'Typography pairing, grid systems, and layout balance',
      'Brand identity kits and color discipline',
      'Social media carousels, ad creatives, and thumbnails',
      'Export standards for web, print, and client handoff',
    ],
    tools: ['Figma', 'Adobe Photoshop', 'Illustrator', 'Canva Pro'],
    projectDeliverable: 'Deliver a full visual identity kit with logo variations, social templates, and ad creatives.',
  },
  {
    id: 'video-editing',
    index: '06',
    title: 'Professional Video Editing',
    category: 'Growth & Media',
    format: 'Post-Production Lab',
    duration: '5 Weeks',
    icon: Video,
    shortDescription:
      'Edit high-retention short-form reels, commercial promos, and YouTube storytelling with clean motion pacing.',
    overview:
      'Master rhythm, sound design, color grading, and narrative hooks tailored for modern social platforms and brand launch films.',
    skillsCovered: [
      'Hook pacing, timeline structure, and storytelling cuts',
      'Kinetic captions, clean transitions, and motion polish',
      'Audio cleanup, SFX layering, and voice balance',
      'Color correction and export optimization',
    ],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'CapCut Pro', 'After Effects Basics'],
    projectDeliverable: 'Produce 3 polished short-form brand reels and 1 long-form edited showcase video.',
  },
  {
    id: 'business-startup',
    index: '07',
    title: 'Business & Startup Fundamentals',
    category: 'Business & Career',
    format: 'Case Study Cohort',
    duration: '4 Weeks',
    icon: Briefcase,
    shortDescription:
      'Validate ideas, design lean business models, manage operations, and build scalable digital ventures.',
    overview:
      'Think like an operator and founder. Examine how early-stage ventures validate demand, control burn, build distribution channels, and scale delivery systems.',
    skillsCovered: [
      'Problem validation and MVP scoping',
      'Unit economics, margins, and lean operations',
      'Brand positioning and go-to-market planning',
      'Team workflows and SOP documentation',
    ],
    tools: ['Lean Canvas', 'Notion', 'Google Workspace', 'Pitch Deck Frameworks'],
    projectDeliverable: 'Present an investor-ready lean business blueprint and 90-day launch roadmap.',
  },
  {
    id: 'finance-fundamentals',
    index: '08',
    title: 'Finance Fundamentals',
    category: 'Business & Career',
    format: 'Applied Workshop',
    duration: '4 Weeks',
    icon: Wallet,
    shortDescription:
      'Understand cash flow, budgeting, business accounting basics, pricing margins, and personal wealth discipline.',
    overview:
      'Make smarter financial decisions as a student, freelancer, or founder. Demystify profit vs. cash flow, invoicing, tax readiness, and long-term compounding.',
    skillsCovered: [
      'Personal budgeting and emergency reserve planning',
      'Business revenue, expenses, and cash flow tracking',
      'Margin calculation and profitable service pricing',
      'Introductory investing principles and risk awareness',
    ],
    tools: ['Google Sheets / Excel', 'Cashflow Models', 'Invoicing Templates'],
    projectDeliverable: 'Build a working 12-month personal and freelance cash-flow tracker spreadsheet.',
  },
  {
    id: 'sales-client-acquisition',
    index: '09',
    title: 'Sales & Client Acquisition',
    category: 'Business & Career',
    format: 'Roleplay & Scripts',
    duration: '4 Weeks',
    icon: Handshake,
    shortDescription:
      'Master discovery calls, objection handling, cold outreach, and pipeline systems that close real deals.',
    overview:
      'Revenue depends on clear communication and structured follow-through. Practice consultative selling without hype so clients trust your recommendations.',
    skillsCovered: [
      'Ideal client profiling and lead research',
      'Cold email, DM, and WhatsApp outreach structure',
      'Discovery call frameworks and active listening',
      'Handling pricing objections and closing ethically',
    ],
    tools: ['CRM Pipelines', 'LinkedIn Sales Nav', 'Outreach Templates'],
    projectDeliverable: 'Complete a mock discovery call simulation and build a 50-lead outreach tracker.',
  },
  {
    id: 'programming-coding-basics',
    index: '10',
    title: 'Programming & Coding Basics',
    category: 'AI & Tech',
    format: 'Guided Coding',
    duration: '6 Weeks',
    icon: Code2,
    shortDescription:
      'Develop solid problem-solving logic, clean syntax habits, and confidence writing modern JavaScript and Python.',
    overview:
      'Designed for complete beginners and career switchers. Build strong mental models around variables, loops, data structures, functions, and debugging.',
    skillsCovered: [
      'Algorithmic thinking and problem decomposition',
      'Core JavaScript & Python programming fundamentals',
      'Working with JSON data, APIs, and Git version control',
      'Debugging workflows and reading technical docs',
    ],
    tools: ['VS Code', 'Git & GitHub', 'JavaScript', 'Python'],
    projectDeliverable: 'Build and push 3 utility scripts and an interactive browser mini-app to GitHub.',
  },
  {
    id: 'cyber-security',
    index: '11',
    title: 'Cyber Security',
    category: 'AI & Tech',
    format: 'Defense Lab',
    duration: '5 Weeks',
    icon: ShieldCheck,
    shortDescription:
      'Learn practical threat awareness, network fundamentals, web security hygiene, and ethical defense practices.',
    overview:
      'Understand how modern systems are protected against phishing, misconfigurations, weak authentication, and common web vulnerabilities.',
    skillsCovered: [
      'Networking essentials, DNS, HTTPS, and firewalls',
      'Common web risks (OWASP Top 10 overview)',
      'Identity protection, 2FA, and password security',
      'Incident awareness and safe digital hygiene for teams',
    ],
    tools: ['Linux Basics', 'Wireshark Overview', 'Browser DevTools', 'Security Checklists'],
    projectDeliverable: 'Audit a sample web application checklist and produce a practical security hardening brief.',
  },
  {
    id: 'portfolio-career-building',
    index: '12',
    title: 'Portfolio & Career Building',
    category: 'Business & Career',
    format: '1-on-1 Review',
    duration: '3 Weeks',
    icon: Compass,
    shortDescription:
      'Transform projects into compelling case studies, standout resumes, and high-converting LinkedIn profiles.',
    overview:
      'Employers and clients hire proof, not certificates. Package your completed ADFLECT builds into a crisp personal portfolio that tells your story clearly.',
    skillsCovered: [
      'Case study storytelling with measurable outcomes',
      'ATS-ready modern resumes and cover notes',
      'LinkedIn optimization and proof-of-work posting',
      'Technical and behavioral interview preparation',
    ],
    tools: ['Portfolio Web Builder', 'LinkedIn', 'GitHub Profile', 'Notion'],
    projectDeliverable: 'Launch a live personal portfolio website showcasing at least 3 verified project case studies.',
  },
  {
    id: 'communication-soft-skills',
    index: '13',
    title: 'Communication & Soft Skills',
    category: 'Business & Career',
    format: 'Interactive Studio',
    duration: '4 Weeks',
    icon: MessageSquare,
    shortDescription:
      'Sharpen speaking confidence, executive writing, client presentations, and collaborative workplace leadership.',
    overview:
      'Technical ability opens the door; clear communication accelerates your career. Build poise across emails, standups, pitch calls, and stakeholder reviews.',
    skillsCovered: [
      'Structured speaking and confident presentation delivery',
      'Crisp professional emails and project updates',
      'Time management, focus habits, and accountability',
      'Team collaboration and constructive feedback',
    ],
    tools: ['Presentation Decks', 'Async Video Updates', 'Feedback Rubrics'],
    projectDeliverable: 'Deliver a recorded 5-minute executive project pitch reviewed with mentor feedback.',
  },
  {
    id: 'real-world-practical-projects',
    index: '14',
    title: 'Real-World Practical Projects',
    category: 'AI & Tech',
    format: 'Live Agency Brief',
    duration: 'Capstone',
    icon: FolderGit2,
    shortDescription:
      'Apply everything you learn inside live project briefs guided by ADFLECT Business Solutions teams.',
    overview:
      'The capstone bridge between learning and earning. Collaborate under real deadlines, iterate through client feedback loops, and ship portfolio-worthy deliverables.',
    skillsCovered: [
      'Scoping requirements from real client briefs',
      'Sprint planning, QA reviews, and deadline discipline',
      'Cross-functional collaboration across tech and growth',
      'Final deployment, documentation, and handoff',
    ],
    tools: ['GitHub', 'Figma', 'Project Boards', 'Live Staging Environments'],
    projectDeliverable: 'Ship an end-to-end capstone deliverable reviewed by ADFLECT industry mentors.',
  },
];

export const LEARNING_EXPERIENCE = [
  {
    number: '01',
    title: 'Hands-on practical training',
    detail: 'Every session replaces passive slides with live builds, guided exercises, and active troubleshooting.',
  },
  {
    number: '02',
    title: 'Real business case studies',
    detail: 'Break down campaigns, products, and workflows drawn straight from active market problems.',
  },
  {
    number: '03',
    title: 'Live projects and assignments',
    detail: 'Work through realistic briefs with deadlines, peer critique, and structured mentor feedback.',
  },
  {
    number: '04',
    title: 'AI-powered productivity workflows',
    detail: 'Adopt modern AI tools to research faster, automate repetitive tasks, and multiply output quality.',
  },
  {
    number: '05',
    title: 'Industry-oriented skills',
    detail: 'Curriculum aligned to what hiring teams, agencies, and paying freelance clients actually demand.',
  },
  {
    number: '06',
    title: 'Portfolio development',
    detail: 'Graduate with tangible shipped work and documented case studies you can show immediately.',
  },
  {
    number: '07',
    title: 'Practical exposure from ADFLECT Business Solutions',
    detail: 'Observe and contribute to real agency delivery standards across software, marketing, and branding.',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Learn by Doing',
    description:
      'Less theory, more shipping. Build real assets inside every module instead of memorizing textbook definitions.',
  },
  {
    title: 'Real Business Exposure',
    description:
      'See how digital businesses acquire leads, close clients, and deliver software inside ADFLECT Business Solutions.',
  },
  {
    title: 'Industry-Relevant Skills',
    description:
      'Curated around modern workflows used by tech startups, digital agencies, and independent operators.',
  },
  {
    title: 'AI-First Learning',
    description:
      'Every track integrates practical AI tooling so you work smarter across code, marketing, design, and operations.',
  },
  {
    title: 'Project-Based Education',
    description:
      'Leave with verifiable deliverables, live demos, and campaign decks ready for interviews or client pitches.',
  },
  {
    title: 'Career & Business Growth',
    description:
      'Structured guidance whether you aim to land a strong tech role, freelance globally, or launch your own venture.',
  },
];

export type PortfolioCategory =
  | 'All Work'
  | 'Web Development'
  | 'Digital Marketing'
  | 'AI Automation'
  | 'Branding'
  | 'Software Solutions';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Work'>;
  year: string;
  summary: string;
  impactMetric: string;
  image?: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ai-lead-orchestrator',
    title: 'Autonomous Lead Qualification Pipeline',
    category: 'AI Automation',
    year: '2026',
    summary:
      'Multi-step agentic intake workflow routing web enquiries into structured CRM follow-ups and instant team briefs.',
    impactMetric: '72% faster response turnaround',
    image: GENERATED_IMAGES.portfolioAi,
    challenge:
      'A growing service team was losing high-intent leads due to slow manual triage across email, WhatsApp, and web forms.',
    solution:
      'Designed an automated AI qualification pipeline that categorizes intent, scores urgency, drafts tailored replies, and logs structured records instantaneously.',
    deliverables: ['Agentic workflow graph', 'CRM webhook integration', 'Automated follow-up templates'],
  },
  {
    id: 'saas-commerce-platform',
    title: 'Modern B2B Service & Booking Portal',
    category: 'Web Development',
    year: '2026',
    summary:
      'High-speed responsive web platform featuring interactive service discovery, dynamic scheduling, and mobile-first UX.',
    impactMetric: '2.4x higher enquiry conversion',
    image: GENERATED_IMAGES.portfolioWeb,
    challenge:
      'An outdated brochure website failed on mobile devices and gave prospects no structured way to request tailored quotes.',
    solution:
      'Architected a crisp React and TypeScript web experience with clear visual hierarchy, fast load performance, and a validated lead capture funnel.',
    deliverables: ['Responsive UI architecture', 'Interactive enquiry engine', 'Technical SEO setup'],
  },
  {
    id: 'performance-growth-engine',
    title: 'Full-Funnel Performance Acquisition',
    category: 'Digital Marketing',
    year: '2025',
    summary:
      'Targeted Meta and search campaign system pairing conversion-tested creative with real-time ROI tracking.',
    impactMetric: '+140% qualified inbound leads',
    image: GENERATED_IMAGES.portfolioMarketing,
    challenge:
      'Rising ad costs were compressing margins because campaigns lacked creative testing discipline and clear landing-page alignment.',
    solution:
      'Rebuilt the acquisition funnel from audience messaging through ad creative sprints and retargeting sequences tied to cost-per-qualified-lead.',
    deliverables: ['Paid search & social funnels', 'Creative testing calendar', 'Weekly KPI reporting dashboard'],
  },
  {
    id: 'visual-brand-identity',
    title: 'Corporate Identity & Design System',
    category: 'Branding',
    year: '2025',
    summary:
      'Complete brand architecture covering mark geometry, color discipline, typography guidelines, and sales collateral.',
    impactMetric: 'Unified across 18+ brand touchpoints',
    image: GENERATED_IMAGES.portfolioBranding,
    challenge:
      'A multi-vertical venture lacked visual consistency across pitch decks, social media channels, and client proposals.',
    solution:
      'Crafted a timeless royal-blue and slate design language with modular Figma templates enabling fast, cohesive asset production.',
    deliverables: ['Brand book & logo suite', 'Social & pitch deck kit', 'Component style tokens'],
  },
  {
    id: 'internal-ops-suite',
    title: 'Client Delivery & Enquiry Operations Suite',
    category: 'Software Solutions',
    year: '2026',
    summary:
      'Custom internal admin dashboard streamlining lead tracking, pipeline statuses, notes, and CSV exports with strict RBAC.',
    impactMetric: 'Zero missed client follow-ups',
    challenge:
      'Distributed spreadsheets made it impossible for management teams to track enquiry statuses or collaborate securely on lead notes.',
    solution:
      'Engineered a secure cloud-backed operations console featuring Google Sign-In, role-based access rules, real-time filtering, and instant exports.',
    deliverables: ['Admin RBAC dashboard', 'Firestore security architecture', 'One-click reporting exports'],
  },
  {
    id: 'campus-studio-launch',
    title: 'EdTech Cohort Launch & Funnel System',
    category: 'Digital Marketing',
    year: '2026',
    summary:
      'Integrated launch strategy combining organic video hooks, community channels, and automated onboarding prompts.',
    impactMetric: '100+ students onboarded across cohorts',
    image: GENERATED_IMAGES.heroStudio,
    challenge:
      'Turning passive social media viewers into engaged learners who stay active beyond initial sign-up.',
    solution:
      'Paired short-form educational content with a dedicated WhatsApp community funnel and crisp course landing pages.',
    deliverables: ['Launch campaign roadmap', 'Community growth loop', 'Conversion landing pages'],
  },
];

export const COURSE_SELECT_OPTIONS = [
  ...COURSE_MODULES.map((m) => m.title),
  'ADFLECT Business Solutions Consultation',
  'General Program Guidance',
];
