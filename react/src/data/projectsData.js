export const projectFilterCategories = [
  'All Projects',
  'Web Development',
  'Full-Stack Development',
  'UI/UX Design',
  'E-commerce',
  'Dashboard',
  'Creative Design',
];

export const projectsList = [
  {
    _id: 'evangadiforum',
    slug: 'evangadiforum',
    number: '01',
    title: 'EvangadiForum',
    projectType: 'Original Application',
    status: 'Full-Stack AI Build',
    featured: true,
    primaryCategory: 'Full-Stack Development',
    categories: ['Full-Stack Development', 'Web Development'],
    summary:
      'An AI-powered full-stack developer Q&A platform featuring semantic search, similar-question matching, RAG document retrieval, answer summarization, and AI quality checks.',
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    previewTheme: 'forum',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'EvangadiForum is an AI-powered full-stack community Q&A platform built to help developers ask clearer technical questions, uncover similar discussions semantically, retrieve grounded answers from RAG documents, and synthesize community threads cleanly.',
      objectives: {
        problem:
          'Developers often struggle with duplicate questions, keyword-only search limits, long multi-answer threads, and unclear or off-topic replies.',
        purpose:
          'Combine relational Q&A workflows with AI semantic search, RAG document retrieval, automated answer summarization, and real-time quality & answer-fit checks.',
        targetUsers:
          'Students and developers seeking accurate technical answers, relevant past discussions, and high-signal peer knowledge sharing.',
      },
      features: [
        'User registration and JWT-based authentication flow',
        'Create, browse, and manage structured technical questions and threaded answers',
        'AI semantic search to find relevant discussions by intent rather than exact keywords',
        'AI similar-question detection to surface existing threads before posting duplicates',
        'RAG (Retrieval-Augmented Generation) document support for grounded, context-aware technical answers',
        'AI multi-answer summarization condensing multiple replies on a question into one clear takeaway',
        'Real-time AI quality & clarity check while drafting and posting questions or answers',
        'AI answer-fit verification checking how accurately a posted answer addresses the question',
        'Relational MySQL data modeling and responsive React UI with protected routes',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Designed relational schemas and mapped AI workflows for search, RAG, and moderation.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Created scannable discussion cards, AI feedback prompts, and clean Q&A forms.',
        },
        {
          stage: 'Implementation',
          detail: 'Built Express REST endpoints, MySQL persistence, AI pipelines, and a modular React UI.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Verified auth guards, AI validation prompts, search relevance, and mobile responsiveness.',
        },
      ],
      gallery: [
        {
          id: 'desktop-forum',
          title: 'Community Question Feed',
          viewport: 'Desktop View',
          caption: 'Authenticated discussion listing with quick question creation.',
          variant: 'desktop',
        },
        {
          id: 'mobile-forum',
          title: 'Mobile Discussion Thread',
          viewport: 'Mobile View',
          caption: 'Readable question & answer flow tailored for mobile screens.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'autocoregarage',
    slug: 'autocoregarage',
    number: '02',
    title: 'AutoCoreGarage',
    projectType: 'Original Application',
    status: 'Full-Stack Build',
    featured: true,
    primaryCategory: 'Full-Stack Development',
    categories: ['Full-Stack Development', 'Web Development', 'Dashboard'],
    summary:
      'A full-stack automotive garage and service management application built to coordinate customer records, vehicle intake, service orders, and workflow status.',
    techStack: ['React', 'Node.js', 'Express', 'MySQL', 'REST API'],
    previewTheme: 'garage',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'AutoCoreGarage is a full-stack automotive workshop management application designed to organize customers, vehicles, service requests, and repair status tracking.',
      objectives: {
        problem:
          'Automotive workshops struggle when customer vehicles, service orders, and repair progress are tracked manually.',
        purpose:
          'Provide a unified full-stack management interface backed by structured database relationships and role-aware operations.',
        targetUsers:
          'Garage managers, mechanics, and service reception teams managing daily vehicle jobs.',
      },
      features: [
        'Customer and vehicle registration tied to service order records',
        'Service status tracking across intake, repair, and completion stages',
        'Structured Express REST API with relational database persistence',
        'Responsive workspace dashboard for managing orders and service items',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Modeled relationships between customers, vehicles, employees, and service orders.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Organized operational views so active repair jobs and actions stay clear.',
        },
        {
          stage: 'Implementation',
          detail: 'Connected React service management views to Express and SQL endpoints.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Validated form workflows, order state updates, and responsive tables.',
        },
      ],
      gallery: [
        {
          id: 'desktop-garage',
          title: 'Service Order Management',
          viewport: 'Desktop View',
          caption: 'Overview of customer vehicles, service tasks, and repair stages.',
          variant: 'desktop',
        },
        {
          id: 'mobile-garage',
          title: 'Mobile Workshop View',
          viewport: 'Mobile View',
          caption: 'Compact service status cards accessible on tablet and mobile.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'chatgpt-ai-web-app',
    slug: 'chatgpt-ai-web-app',
    number: '03',
    title: 'ChatGPT AI Web App',
    projectType: 'Original Application',
    status: 'Full-Stack AI Build',
    featured: true,
    primaryCategory: 'Full-Stack Development',
    categories: ['Full-Stack Development', 'Web Development', 'UI/UX Design'],
    summary:
      'An AI-powered conversational web application built to deliver prompt-based assistance through a clean chat interface and backend API integration.',
    techStack: ['React', 'Node.js', 'Express', 'REST API', 'JSON'],
    previewTheme: 'chatgpt',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A full-stack conversational AI web interface connecting a responsive React chat workspace to a Node.js & Express backend proxy for secure AI API requests.',
      objectives: {
        problem:
          'Integrating AI models directly in the browser exposes API keys and lacks structured conversation state management.',
        purpose:
          'Route AI prompt requests safely through a backend API while delivering a smooth, readable chat experience.',
        targetUsers:
          'Users seeking fast, focused conversational AI assistance on desktop and mobile.',
      },
      features: [
        'Clean conversational prompt & response UI with message history',
        'Backend Express API layer securing environment keys and handling requests',
        'Structured JSON payload validation and loading/error state feedback',
        'Responsive sidebar and mobile-friendly chat composer',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Separated frontend chat state from server-side AI API key handling.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Focused on readable message typography, contrast, and clean input focus.',
        },
        {
          stage: 'Implementation',
          detail: 'Built React chat components backed by an Express REST endpoint.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Tested loading states, empty-input guards, and error recovery.',
        },
      ],
      gallery: [
        {
          id: 'desktop-chatgpt',
          title: 'Conversational AI Workspace',
          viewport: 'Desktop View',
          caption: 'Sidebar navigation paired with clean prompt-and-response chat thread.',
          variant: 'desktop',
        },
        {
          id: 'mobile-chatgpt',
          title: 'Mobile Chat Interface',
          viewport: 'Mobile View',
          caption: 'Focused mobile thread layout and sticky message composer.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'amazon-website-concept',
    slug: 'amazon-website-concept',
    number: '04',
    title: 'Amazon E-commerce Build',
    projectType: 'Full-Stack / Concept Build',
    status: 'Full-Stack Build',
    featured: false,
    primaryCategory: 'E-commerce / Full-Stack Development',
    categories: ['Full-Stack Development', 'Web Development', 'E-commerce'],
    summary:
      'An e-commerce application inspired by modern online retail workflows, featuring product discovery, shopping cart management, and backend checkout integration.',
    techStack: ['React', 'Node.js', 'Express', 'REST API', 'CSS'],
    previewTheme: 'amazon',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A full-stack e-commerce build exploring product catalog browsing, persistent cart state, and backend-supported order workflows.',
      objectives: {
        problem:
          'Online retail platforms require coordinated state across product listings, shopping carts, and order totals.',
        purpose:
          'Implement an end-to-end storefront workflow connecting React cart state to backend APIs.',
        targetUsers:
          'Shoppers browsing items, adjusting cart quantities, and completing checkout steps.',
      },
      features: [
        'Product catalog grid with item details and category browsing',
        'Interactive shopping cart state for adding, updating, and removing items',
        'Backend API integration supporting order and checkout workflows',
        'Responsive storefront layout adapting across desktop and mobile',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Mapped shopping flow from product catalog through cart summary and checkout.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Structured clear pricing, action buttons, and cart item summaries.',
        },
        {
          stage: 'Implementation',
          detail: 'Built modular React storefront components connected to Node.js endpoints.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Verified cart state updates and responsive product card alignment.',
        },
      ],
      gallery: [
        {
          id: 'desktop-storefront',
          title: 'Desktop Storefront View',
          viewport: 'Desktop View',
          caption: 'Hero showcase banner paired with structured product discovery cards.',
          variant: 'desktop',
        },
        {
          id: 'mobile-storefront',
          title: 'Responsive Mobile Layout',
          viewport: 'Mobile View',
          caption: 'Stacked single-column product cards and touch-friendly navigation.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'netflix-website-concept',
    slug: 'netflix-website-concept',
    number: '05',
    title: 'Netflix Streaming Build',
    projectType: 'Concept / Media Build',
    status: 'Frontend Build',
    featured: false,
    primaryCategory: 'Frontend Development / Entertainment',
    categories: ['Web Development', 'UI/UX Design', 'Creative Design'],
    summary:
      'An entertainment-platform build showcasing dynamic media discovery, responsive poster rows, and modern streaming-style interfaces.',
    techStack: ['React', 'JavaScript', 'CSS', 'REST API', 'JSON'],
    previewTheme: 'netflix',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A dark-themed streaming interface built to practice dynamic media API integration, featured title spotlights, and responsive poster browsing.',
      objectives: {
        problem:
          'Media libraries contain hundreds of titles that require intuitive grouping and clear visual focus.',
        purpose:
          'Practice consuming media REST APIs, organizing genre rows, and handling responsive poster layouts in React.',
        targetUsers:
          'Viewers browsing curated entertainment categories across desktop and mobile.',
      },
      features: [
        'Featured title banner with gradient scrim for readable overlay text',
        'Categorized horizontal media rows populated from API/JSON data',
        'Hover card elevation and clean trailer/preview interactions',
        'Responsive layout scaling cleanly to compact mobile screens',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Defined component structure for hero spotlight and reusable media rows.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Designed dark-surface contrast and hover focus states on poster tiles.',
        },
        {
          stage: 'Implementation',
          detail: 'Built dynamic row components consuming REST API media feeds.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Improved scroll behavior and touch friendliness across smaller screens.',
        },
      ],
      gallery: [
        {
          id: 'desktop-streaming',
          title: 'Streaming Browse Interface',
          viewport: 'Desktop View',
          caption: 'Featured spotlight paired with categorized content rows.',
          variant: 'desktop',
        },
        {
          id: 'mobile-streaming',
          title: 'Mobile Content Rows',
          viewport: 'Mobile View',
          caption: 'Compact media cards optimized for mobile browsing.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'apple-website-concept',
    slug: 'apple-website-concept',
    number: '06',
    title: 'Apple Website Concept',
    projectType: 'Concept Redesign',
    status: 'UI Concept',
    featured: false,
    primaryCategory: 'Web Design / UI Development',
    categories: ['Web Development', 'UI/UX Design', 'Creative Design'],
    summary:
      'A concept redesign focused on minimalist design, elegant typography, product presentation, and polished user interfaces.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
    previewTheme: 'apple',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A visual design and front-end layout exercise focused on generous negative space, crisp typographic scale, and editorial product presentation.',
      objectives: {
        problem:
          'Product showcase pages lose impact when visual noise competes with the featured hardware and key copy.',
        purpose:
          'Explore minimalist section pacing, balanced typography, and clean call-to-action alignment.',
        targetUsers:
          'Design-conscious visitors exploring flagship product highlights and specifications.',
      },
      features: [
        'Editorial full-bleed product hero section with focused headline hierarchy',
        'Clean modular specification cards with balanced whitespace',
        'Consistent responsive typography scaling from mobile to widescreen',
        'Subtle hover transitions without visual clutter',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Outlined section rhythm alternating dark and neutral showcase bands.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Balanced spacing, headline scale, and minimalist button styling.',
        },
        {
          stage: 'Implementation',
          detail: 'Implemented clean semantic sections and responsive CSS grid layouts.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Refined padding and contrast ratios across viewport breakpoints.',
        },
      ],
      gallery: [
        {
          id: 'desktop-editorial',
          title: 'Editorial Product Showcase',
          viewport: 'Desktop View',
          caption: 'Minimalist headline framing and split feature grid.',
          variant: 'desktop',
        },
        {
          id: 'mobile-editorial',
          title: 'Mobile Product Presentation',
          viewport: 'Mobile View',
          caption: 'Clean vertical flow preserving typographic clarity.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'analytics-dashboard',
    slug: 'analytics-dashboard',
    number: '07',
    title: 'Analytics Dashboard',
    projectType: 'Original Concept',
    status: 'UI & Data Concept',
    featured: false,
    primaryCategory: 'Dashboard / Data Visualization',
    categories: ['Dashboard', 'Web Development', 'UI/UX Design'],
    summary:
      'A modern analytics dashboard concept focused on presenting information through organized layouts, visual metrics, and data-driven interfaces.',
    techStack: ['React', 'JavaScript', 'Tailwind CSS', 'JSON', 'REST API'],
    previewTheme: 'dashboard',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A dark-mode operational dashboard interface designed to present structured KPI summaries, activity tables, and visual trend panels without visual overload.',
      objectives: {
        problem:
          'Data-heavy dashboards become hard to read when tables, filters, and metric cards lack hierarchy.',
        purpose:
          'Design a calm, scannable layout system for monitoring application metrics and structured records.',
        targetUsers:
          'Product owners and developers reviewing operational metrics and activity logs.',
      },
      features: [
        'Organized KPI summary cards with clean visual contrast',
        'Structured activity table and status indicators',
        'Modular sidebar and responsive multi-panel workspace grid',
        'Consistent dark-surface palette preventing eye strain',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Prioritized primary metrics above secondary tables and filters.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Established consistent card spacing, border hierarchy, and accent colors.',
        },
        {
          stage: 'Implementation',
          detail: 'Built reusable panel cards and responsive dashboard grid in React.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Verified table readability and panel stacking across tablet and mobile.',
        },
      ],
      gallery: [
        {
          id: 'desktop-dashboard',
          title: 'Workspace Overview Panel',
          viewport: 'Desktop View',
          caption: 'KPI summary row, trend visualization, and structured table.',
          variant: 'desktop',
        },
        {
          id: 'mobile-dashboard',
          title: 'Compact Mobile Metrics',
          viewport: 'Mobile View',
          caption: 'Stacked KPI cards and readable mobile data panels.',
          variant: 'mobile',
        },
      ],
    },
  },
];

export const projectTechStackGroups = [
  {
    group: 'Frontend',
    items: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'React', 'JSX', 'jQuery'],
  },
  {
    group: 'Backend',
    items: ['Node.js', 'Express', 'REST API', 'JSON'],
  },
  {
    group: 'Database',
    items: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    group: 'Design',
    items: ['Responsive Layouts', 'User Interface Design', 'Design Systems'],
  },
  {
    group: 'DevOps',
    items: ['Git & GitHub', 'Docker', 'Linux', 'Nginx'],
  },
];

export const developmentProcessStages = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understanding project requirements and identifying problems.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Planning the interface, user experience, and visual direction.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Building functional, responsive, and maintainable applications.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'Testing, refining, and deploying the completed experience.',
  },
];
