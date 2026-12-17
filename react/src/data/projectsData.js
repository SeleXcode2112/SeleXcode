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
    _id: 'amazon-website-concept',
    slug: 'amazon-website-concept',
    number: '01',
    title: 'Amazon Website Concept',
    projectType: 'Concept Redesign',
    status: 'UI Concept',
    featured: true,
    primaryCategory: 'E-commerce / Web Development',
    categories: ['Web Development', 'E-commerce', 'UI/UX Design'],
    summary:
      'A concept project inspired by modern e-commerce experiences, focusing on product discovery, shopping interfaces, and responsive layouts.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
    previewTheme: 'amazon',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'An independent front-end concept study exploring how dense product catalogs, navigation bars, and shopping card grids can stay scannable across desktop and mobile viewports.',
      objectives: {
        problem:
          'Large retail storefronts often overwhelm visitors with cluttered navigation, inconsistent card spacing, and hard-to-scan product metadata.',
        purpose:
          'Practice structuring clear visual hierarchy, category browsing, and responsive product grids in a concept interface.',
        targetUsers:
          'Online shoppers comparing products quickly across desktop, tablet, and mobile screens.',
      },
      features: [
        'Multi-column responsive product grid with structured pricing and rating layout',
        'Category navigation strip and prominent search bar layout',
        'Product showcase cards designed for clear visual hierarchy',
        'Concept cart preview state for browsing interactions',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Mapped key e-commerce browsing flows from storefront landing to product grid.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Defined card proportions, contrast hierarchy, and responsive breakpoints.',
        },
        {
          stage: 'Implementation',
          detail: 'Built modular React components with reusable layout grids and clean CSS.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Verified layout wrapping and readability across smaller mobile widths.',
        },
      ],
      gallery: [
        {
          id: 'desktop-storefront',
          title: 'Desktop Storefront Concept',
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
    _id: 'apple-website-concept',
    slug: 'apple-website-concept',
    number: '02',
    title: 'Apple Website Concept',
    projectType: 'Concept Redesign',
    status: 'UI Concept',
    featured: true,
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
    _id: 'netflix-website-concept',
    slug: 'netflix-website-concept',
    number: '03',
    title: 'Netflix Website Concept',
    projectType: 'Concept Redesign',
    status: 'Frontend Concept',
    featured: false,
    primaryCategory: 'Frontend Development / Entertainment',
    categories: ['Web Development', 'UI/UX Design', 'Creative Design'],
    summary:
      'An entertainment-platform concept showcasing content discovery, responsive layouts, and modern streaming-style interfaces.',
    techStack: ['React', 'JavaScript', 'CSS', 'REST API', 'JSON'],
    previewTheme: 'netflix',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A dark-themed streaming interface concept built to practice media row layouts, featured hero banners, and responsive poster browsing.',
      objectives: {
        problem:
          'Media libraries contain hundreds of titles that require intuitive horizontal grouping and clear visual focus.',
        purpose:
          'Practice organizing media categories, featured title previews, and smooth row browsing in React.',
        targetUsers:
          'Viewers browsing curated entertainment categories across desktop and mobile.',
      },
      features: [
        'Featured title banner with gradient scrim for readable overlay text',
        'Categorized horizontal media rows with hover card elevation',
        'Structured JSON data rendering for genre rows and title metadata',
        'Responsive grid fallback on compact mobile screens',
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
          detail: 'Built dynamic row components consuming structured JSON media lists.',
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
    _id: 'youtube-website-concept',
    slug: 'youtube-website-concept',
    number: '04',
    title: 'YouTube Website Concept',
    projectType: 'Concept Redesign',
    status: 'Frontend Concept',
    featured: false,
    primaryCategory: 'Frontend Development / Media',
    categories: ['Web Development', 'UI/UX Design'],
    summary:
      'A video-platform concept focused on content browsing, video presentation, and user-friendly navigation.',
    techStack: ['React', 'JavaScript', 'CSS', 'REST API', 'JSON'],
    previewTheme: 'youtube',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'A video-browsing UI concept exploring persistent sidebar navigation, topic filter chips, and clean thumbnail card grids.',
      objectives: {
        problem:
          'Video platforms balance dense content feeds with quick topic filtering and clear channel metadata.',
        purpose:
          'Refine multi-region layout composition combining top search, collapsible sidebar, and responsive video cards.',
        targetUsers:
          'Users discovering and filtering video content by topic and creator.',
      },
      features: [
        'Topic filter bar with active chip highlighting',
        'Responsive video card grid with aspect-ratio-locked thumbnails',
        'Sidebar navigation layout adapting across desktop and tablet breakpoints',
        'Clean typography hierarchy separating titles, channels, and timestamps',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Structured page shell into header, collapsible sidebar, and feed grid.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Focused on card metadata clarity and comfortable grid spacing.',
        },
        {
          stage: 'Implementation',
          detail: 'Built reusable feed card and filter chip components in React.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Checked grid column transitions from 4-column desktop to 1-column mobile.',
        },
      ],
      gallery: [
        {
          id: 'desktop-feed',
          title: 'Video Discovery Feed',
          viewport: 'Desktop View',
          caption: 'Topic chip bar, left navigation rail, and responsive video grid.',
          variant: 'desktop',
        },
        {
          id: 'mobile-feed',
          title: 'Mobile Feed Layout',
          viewport: 'Mobile View',
          caption: 'Single-column video cards with scrollable topic filters.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'ecommerce-application',
    slug: 'ecommerce-application',
    number: '05',
    title: 'E-commerce Application',
    projectType: 'Original Application',
    status: 'Full-Stack Build',
    featured: true,
    primaryCategory: 'Full-Stack Development',
    categories: ['Full-Stack Development', 'E-commerce', 'Web Development'],
    summary:
      'A digital shopping application demonstrating product management, shopping functionality, and database integration.',
    techStack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
    previewTheme: 'ecommerce',
    imageUrl: '',
    liveUrl: '',
    repoUrl: '',
    caseStudy: {
      intro:
        'An original full-stack shopping application uniting a React storefront with an Express REST API and persistent database product/order records.',
      objectives: {
        problem:
          'Static storefronts cannot manage live product catalogs, persistent carts, or backend order records.',
        purpose:
          'Build an end-to-end application connecting UI workflows to REST endpoints and database persistence.',
        targetUsers:
          'Customers browsing products and store administrators managing catalog items.',
      },
      features: [
        'Product catalog browsing with category filtering and item detail views',
        'REST API endpoints for creating, updating, and listing products',
        'Database schema modeling for products and order workflows',
        'Structured validation and error handling across frontend and backend',
      ],
      process: [
        {
          stage: 'Planning',
          detail: 'Designed database collections and REST endpoints for products and carts.',
        },
        {
          stage: 'UI/UX Design',
          detail: 'Created clean product cards, cart summary layout, and form states.',
        },
        {
          stage: 'Implementation',
          detail: 'Connected React components to Node.js/Express APIs backed by MongoDB.',
        },
        {
          stage: 'Testing & Improvements',
          detail: 'Tested API validation, empty states, and responsive checkout layout.',
        },
      ],
      gallery: [
        {
          id: 'desktop-commerce',
          title: 'Full-Stack Storefront View',
          viewport: 'Desktop View',
          caption: 'Catalog view connected to backend product endpoints.',
          variant: 'desktop',
        },
        {
          id: 'mobile-commerce',
          title: 'Mobile Shopping Flow',
          viewport: 'Mobile View',
          caption: 'Responsive product list and streamlined cart controls.',
          variant: 'mobile',
        },
      ],
    },
  },
  {
    _id: 'analytics-dashboard',
    slug: 'analytics-dashboard',
    number: '06',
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
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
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
