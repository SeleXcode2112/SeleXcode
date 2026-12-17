import { projectService } from '../../services/projectService';
import {
  experienceService,
  serviceItemService,
  skillService,
  testimonialService,
} from '../../services/portfolioService';

function toSlug(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function splitCsv(value) {
  return String(value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitLines(value) {
  return String(value || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean);
}

function toOrderNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

const PROJECT_CATEGORIES = [
  'Full-Stack Development',
  'Web Development',
  'UI/UX Design',
  'E-commerce',
  'Dashboard',
  'Creative Design',
  'Full-Stack',
  'Frontend',
  'Backend',
  'Mobile',
  'Other',
];

const PREVIEW_THEMES = [
  { value: 'forum', label: 'Forum / Community' },
  { value: 'garage', label: 'Workshop / Garage' },
  { value: 'chatgpt', label: 'AI Chat Interface' },
  { value: 'amazon', label: 'E-commerce Storefront' },
  { value: 'netflix', label: 'Streaming / Media' },
  { value: 'apple', label: 'Minimalist Product Showcase' },
  { value: 'youtube', label: 'Video Platform' },
  { value: 'dashboard', label: 'Analytics Dashboard' },
  { value: 'ecommerce', label: 'Default Dark Canvas' },
];

export const ADMIN_RESOURCE_CONFIGS = {
  projects: {
    key: 'projects',
    label: 'Projects',
    singular: 'Project',
    service: projectService,
    emptyHint: 'No projects saved in MongoDB yet. Run `npm run seed` or add one here.',
    searchFields: ['title', 'category', 'primaryCategory', 'summary', 'projectType'],
    fields: [
      {
        name: 'title',
        label: 'Project Title',
        type: 'text',
        placeholder: 'e.g. EvangadiForum',
        required: true,
      },
      {
        name: 'slug',
        label: 'URL Slug',
        type: 'text',
        placeholder: 'Auto-generated from title if left blank',
      },
      {
        name: 'category',
        label: 'Primary Category',
        type: 'select',
        options: PROJECT_CATEGORIES.map((c) => ({ value: c, label: c })),
      },
      {
        name: 'projectType',
        label: 'Project Type',
        type: 'text',
        placeholder: 'e.g. Original Application, Concept Redesign',
      },
      {
        name: 'status',
        label: 'Status Badge',
        type: 'text',
        placeholder: 'e.g. Full-Stack Build, Live, In Progress',
      },
      {
        name: 'previewTheme',
        label: 'Wireframe Preview Style (used if no image URL)',
        type: 'select',
        options: PREVIEW_THEMES,
      },
      {
        name: 'summary',
        label: 'Short Summary',
        type: 'textarea',
        rows: 3,
        placeholder: 'Concise overview displayed on project cards...',
        required: true,
      },
      {
        name: 'description',
        label: 'Full Case-Study Intro (optional)',
        type: 'textarea',
        rows: 3,
        placeholder: 'Detailed introduction displayed on the project detail page...',
      },
      {
        name: 'techStack',
        label: 'Tech Stack (comma-separated)',
        type: 'text',
        placeholder: 'React, Node.js, Express, MySQL, REST API',
      },
      {
        name: 'categories',
        label: 'Filter Categories (comma-separated, optional)',
        type: 'text',
        placeholder: 'Full-Stack Development, Web Development',
      },
      {
        name: 'imageUrl',
        label: 'Screenshot / Cover Image (URL or Upload, optional)',
        type: 'image',
        placeholder: 'https://... or upload an image',
      },
      {
        name: 'liveUrl',
        label: 'Live Demo URL (optional)',
        type: 'url',
        placeholder: 'https://...',
      },
      {
        name: 'repoUrl',
        label: 'GitHub Repository URL (optional)',
        type: 'url',
        placeholder: 'https://github.com/SeleXcode2112/...',
      },
      {
        name: 'order',
        label: 'Display Order',
        type: 'number',
        placeholder: '1',
      },
      {
        name: 'featured',
        label: 'Featured project (shown on Home page & highlighted)',
        type: 'checkbox',
      },
    ],
    defaultValues: {
      title: '',
      slug: '',
      category: 'Full-Stack Development',
      projectType: 'Original Application',
      status: 'Full-Stack Build',
      previewTheme: 'ecommerce',
      summary: '',
      description: '',
      techStack: '',
      categories: '',
      imageUrl: '',
      liveUrl: '',
      repoUrl: '',
      order: 0,
      featured: false,
    },
    toFormValues(item) {
      return {
        title: item.title || '',
        slug: item.slug || '',
        category: item.category || item.primaryCategory || 'Full-Stack Development',
        projectType: item.projectType || 'Original Application',
        status: item.status || 'Full-Stack Build',
        previewTheme: item.previewTheme || 'ecommerce',
        summary: item.summary || '',
        description: item.description || '',
        techStack: Array.isArray(item.techStack) ? item.techStack.join(', ') : '',
        categories: Array.isArray(item.categories) ? item.categories.join(', ') : '',
        imageUrl: item.imageUrl || '',
        liveUrl: item.liveUrl || '',
        repoUrl: item.repoUrl || '',
        order: item.order ?? 0,
        featured: Boolean(item.featured),
      };
    },
    toPayload(values) {
      const categoriesList = splitCsv(values.categories);
      return {
        title: values.title.trim(),
        slug: (values.slug || toSlug(values.title)).trim(),
        category: values.category,
        primaryCategory: values.category,
        categories: categoriesList.length > 0 ? categoriesList : [values.category],
        projectType: values.projectType.trim() || 'Original Application',
        status: values.status.trim() || 'Full-Stack Build',
        previewTheme: values.previewTheme || 'ecommerce',
        summary: values.summary.trim(),
        description: values.description.trim(),
        techStack: splitCsv(values.techStack),
        imageUrl: values.imageUrl.trim(),
        liveUrl: values.liveUrl.trim(),
        repoUrl: values.repoUrl.trim(),
        order: toOrderNumber(values.order),
        featured: Boolean(values.featured),
      };
    },
    getCardSummary(item) {
      return {
        badge: item.primaryCategory || item.category,
        secondaryBadge: item.featured ? 'Featured' : item.status || '',
        title: item.title,
        subtitle: item.summary,
        chips: item.techStack || [],
        metaLine: [item.liveUrl ? 'Live URL set' : '', item.repoUrl ? 'Repo URL set' : '']
          .filter(Boolean)
          .join(' · '),
      };
    },
  },

  services: {
    key: 'services',
    label: 'Services',
    singular: 'Service',
    service: serviceItemService,
    emptyHint: 'No services saved in MongoDB yet. Run `npm run seed` or add one here.',
    searchFields: ['title', 'description', 'overview', 'idealFor'],
    fields: [
      {
        name: 'title',
        label: 'Service Title',
        type: 'text',
        placeholder: 'e.g. Web Development',
        required: true,
      },
      {
        name: 'icon',
        label: 'Icon Style',
        type: 'select',
        options: [
          { value: 'code', label: 'Code / Web Development' },
          { value: 'palette', label: 'Design / UI & UX' },
          { value: 'api', label: 'Server / Backend & APIs' },
          { value: 'database', label: 'Database Architecture' },
          { value: 'server', label: 'DevOps & Deployment' },
          { value: 'layers', label: 'Systems & Architecture' },
        ],
      },
      {
        name: 'description',
        label: 'Short Card Description',
        type: 'textarea',
        rows: 3,
        placeholder: 'Concise summary displayed on the service card...',
        required: true,
      },
      {
        name: 'overview',
        label: 'Detailed Overview (shown in Learn More modal)',
        type: 'textarea',
        rows: 3,
        placeholder: 'Deeper explanation of deliverables and engineering approach...',
      },
      {
        name: 'idealFor',
        label: 'Ideal For (optional)',
        type: 'text',
        placeholder: 'e.g. Businesses, founders, and creators launching custom web apps.',
      },
      {
        name: 'features',
        label: 'Key Deliverables (one per line)',
        type: 'textarea',
        rows: 4,
        placeholder: 'Responsive Websites & Landing Pages\nReact & Next.js Frontend Architecture',
      },
      {
        name: 'order',
        label: 'Display Order',
        type: 'number',
        placeholder: '1',
      },
      {
        name: 'featured',
        label: 'Highlight as featured wide card on Services page',
        type: 'checkbox',
      },
    ],
    defaultValues: {
      title: '',
      icon: 'code',
      description: '',
      overview: '',
      idealFor: '',
      features: '',
      order: 0,
      featured: false,
    },
    toFormValues(item) {
      const list = item.features || item.deliverables || [];
      return {
        title: item.title || '',
        icon: item.icon || 'code',
        description: item.description || item.shortDescription || '',
        overview: item.overview || '',
        idealFor: item.idealFor || '',
        features: Array.isArray(list) ? list.join('\n') : '',
        order: item.order ?? 0,
        featured: Boolean(item.featured),
      };
    },
    toPayload(values) {
      return {
        title: values.title.trim(),
        icon: values.icon,
        description: values.description.trim(),
        overview: values.overview.trim(),
        idealFor: values.idealFor.trim(),
        features: splitLines(values.features),
        order: toOrderNumber(values.order),
        featured: Boolean(values.featured),
      };
    },
    getCardSummary(item) {
      return {
        badge: `Order #${item.order ?? 0}`,
        secondaryBadge: item.icon || 'code',
        title: item.title,
        subtitle: item.description,
        chips: item.features || [],
        metaLine: item.idealFor ? `Ideal for: ${item.idealFor}` : '',
      };
    },
  },

  skills: {
    key: 'skills',
    label: 'Skills',
    singular: 'Skill',
    service: skillService,
    emptyHint: 'No skills saved in MongoDB yet. Run `npm run seed` or add one here.',
    searchFields: ['name', 'category'],
    fields: [
      {
        name: 'name',
        label: 'Skill / Technology Name',
        type: 'text',
        placeholder: 'e.g. Next.js, NestJS, Docker',
        required: true,
      },
      {
        name: 'category',
        label: 'Category',
        type: 'select',
        options: [
          { value: 'Frontend', label: 'Frontend' },
          { value: 'Backend', label: 'Backend' },
          { value: 'Database', label: 'Database' },
          { value: 'UI/UX', label: 'UI/UX' },
          { value: 'DevOps & Tools', label: 'DevOps & Tools' },
          { value: 'Other', label: 'Other' },
        ],
      },
      {
        name: 'order',
        label: 'Display Order',
        type: 'number',
        placeholder: '1',
      },
    ],
    defaultValues: {
      name: '',
      category: 'Frontend',
      order: 0,
    },
    toFormValues(item) {
      return {
        name: item.name || '',
        category: item.category || 'Frontend',
        order: item.order ?? 0,
      };
    },
    toPayload(values) {
      return {
        name: values.name.trim(),
        category: values.category,
        order: toOrderNumber(values.order),
      };
    },
    getCardSummary(item) {
      return {
        badge: item.category,
        secondaryBadge: `Order #${item.order ?? 0}`,
        title: item.name,
        subtitle: '',
        chips: [],
        metaLine: '',
      };
    },
  },

  experience: {
    key: 'experience',
    label: 'Experience & Education',
    singular: 'Milestone',
    service: experienceService,
    emptyHint: 'No experience or education milestones saved yet.',
    searchFields: ['role', 'organization', 'location', 'type', 'description'],
    fields: [
      {
        name: 'type',
        label: 'Milestone Type',
        type: 'select',
        options: [
          { value: 'work', label: 'Work / Project Experience' },
          { value: 'education', label: 'Education / Bootcamp' },
        ],
      },
      {
        name: 'role',
        label: 'Role / Degree Title',
        type: 'text',
        placeholder: 'e.g. Full-Stack Software Engineer',
        required: true,
      },
      {
        name: 'organization',
        label: 'Company / Institution',
        type: 'text',
        placeholder: 'e.g. University of Gondar, Evangadi Tech',
        required: true,
      },
      {
        name: 'location',
        label: 'Location (optional)',
        type: 'text',
        placeholder: 'e.g. Remote · Worldwide',
      },
      {
        name: 'period',
        label: 'Period / Status',
        type: 'text',
        placeholder: 'e.g. Present, 6-Month Program, 3rd Year',
        required: true,
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        rows: 3,
        placeholder: 'Summary of focus areas and responsibilities...',
      },
      {
        name: 'highlights',
        label: 'Key Highlights (one per line)',
        type: 'textarea',
        rows: 4,
        placeholder: 'Built full-stack platforms...\nApplied Docker and CI/CD workflows...',
      },
      {
        name: 'order',
        label: 'Display Order',
        type: 'number',
        placeholder: '1',
      },
    ],
    defaultValues: {
      type: 'work',
      role: '',
      organization: '',
      location: '',
      period: '',
      description: '',
      highlights: '',
      order: 0,
    },
    toFormValues(item) {
      return {
        type: item.type === 'education' ? 'education' : 'work',
        role: item.role || '',
        organization: item.organization || '',
        location: item.location || '',
        period: item.period || '',
        description: item.description || '',
        highlights: Array.isArray(item.highlights) ? item.highlights.join('\n') : '',
        order: item.order ?? 0,
      };
    },
    toPayload(values) {
      return {
        type: values.type,
        role: values.role.trim(),
        organization: values.organization.trim(),
        location: values.location.trim(),
        period: values.period.trim(),
        description: values.description.trim(),
        highlights: splitLines(values.highlights),
        order: toOrderNumber(values.order),
      };
    },
    getCardSummary(item) {
      return {
        badge: item.type,
        secondaryBadge: item.period,
        title: item.role,
        subtitle: item.description,
        chips: [],
        metaLine: [item.organization, item.location].filter(Boolean).join(' · '),
      };
    },
  },

  certificates: {
    key: 'certificates',
    label: 'Certificates',
    singular: 'Certificate',
    service: experienceService,
    emptyHint: 'No certificates saved yet. Add your Evangadi Certificate or others here.',
    searchFields: ['role', 'organization', 'credentialId', 'description'],
    fields: [
      {
        name: 'role',
        label: 'Certificate Title',
        type: 'text',
        placeholder: 'e.g. Evangadi Certificate — Full-Stack Web App Development',
        required: true,
      },
      {
        name: 'organization',
        label: 'Issuing Organization',
        type: 'text',
        placeholder: 'e.g. Evangadi Tech',
        required: true,
      },
      {
        name: 'period',
        label: 'Issue Date / Status',
        type: 'text',
        placeholder: 'e.g. Verified · 2025',
        required: true,
      },
      {
        name: 'imageUrl',
        label: 'Certificate Image (Upload File or Paste URL)',
        type: 'image',
        placeholder: 'Upload your certificate scan or paste URL...',
      },
      {
        name: 'credentialId',
        label: 'Credential ID / Program (optional)',
        type: 'text',
        placeholder: 'e.g. 6-Month Intensive Program',
      },
      {
        name: 'credentialUrl',
        label: 'Verification URL (optional)',
        type: 'url',
        placeholder: 'https://...',
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        rows: 3,
        placeholder: 'Skills and competencies validated by this certificate...',
      },
      {
        name: 'highlights',
        label: 'Verified Competencies (one per line)',
        type: 'textarea',
        rows: 3,
        placeholder: 'React, Node.js, Express, REST APIs, and MySQL',
      },
      {
        name: 'order',
        label: 'Display Order',
        type: 'number',
        placeholder: '1',
      },
    ],
    defaultValues: {
      role: '',
      organization: '',
      period: 'Verified',
      imageUrl: '',
      credentialId: '',
      credentialUrl: '',
      description: '',
      highlights: '',
      order: 0,
    },
    toFormValues(item) {
      return {
        role: item.role || '',
        organization: item.organization || '',
        period: item.period || 'Verified',
        imageUrl: item.imageUrl || '',
        credentialId: item.credentialId || '',
        credentialUrl: item.credentialUrl || '',
        description: item.description || '',
        highlights: Array.isArray(item.highlights) ? item.highlights.join('\n') : '',
        order: item.order ?? 0,
      };
    },
    toPayload(values) {
      return {
        type: 'certification',
        role: values.role.trim(),
        organization: values.organization.trim(),
        location: 'Verified Credential',
        period: values.period.trim(),
        imageUrl: values.imageUrl.trim(),
        credentialId: values.credentialId.trim(),
        credentialUrl: values.credentialUrl.trim(),
        description: values.description.trim(),
        highlights: splitLines(values.highlights),
        order: toOrderNumber(values.order),
      };
    },
    getCardSummary(item) {
      return {
        badge: item.organization || 'Certificate',
        secondaryBadge: item.imageUrl ? 'Image Attached' : 'Placeholder Active',
        title: item.role,
        subtitle: item.description,
        chips: item.highlights || [],
        metaLine: [item.period, item.credentialId].filter(Boolean).join(' · '),
      };
    },
  },

  testimonials: {
    key: 'testimonials',
    label: 'Testimonials',
    singular: 'Testimonial',
    service: testimonialService,
    emptyHint: 'No testimonials added yet. Add verified client or mentor quotes here.',
    searchFields: ['author', 'role', 'company', 'quote'],
    fields: [
      {
        name: 'author',
        label: 'Author Name',
        type: 'text',
        placeholder: 'e.g. Client or Mentor Name',
        required: true,
      },
      {
        name: 'role',
        label: 'Role / Title',
        type: 'text',
        placeholder: 'e.g. Product Manager',
      },
      {
        name: 'company',
        label: 'Company / Organization',
        type: 'text',
        placeholder: 'e.g. Company Name',
      },
      {
        name: 'quote',
        label: 'Quote / Feedback',
        type: 'textarea',
        rows: 4,
        placeholder: 'Verified feedback from a collaborator or client...',
        required: true,
      },
      {
        name: 'avatarUrl',
        label: 'Avatar Image URL (optional)',
        type: 'url',
        placeholder: 'https://...',
      },
      {
        name: 'order',
        label: 'Display Order',
        type: 'number',
        placeholder: '1',
      },
    ],
    defaultValues: {
      author: '',
      role: '',
      company: '',
      quote: '',
      avatarUrl: '',
      order: 0,
    },
    toFormValues(item) {
      return {
        author: item.author || '',
        role: item.role || '',
        company: item.company || '',
        quote: item.quote || '',
        avatarUrl: item.avatarUrl || '',
        order: item.order ?? 0,
      };
    },
    toPayload(values) {
      return {
        author: values.author.trim(),
        role: values.role.trim(),
        company: values.company.trim(),
        quote: values.quote.trim(),
        avatarUrl: values.avatarUrl.trim(),
        order: toOrderNumber(values.order),
      };
    },
    getCardSummary(item) {
      return {
        badge: 'Testimonial',
        secondaryBadge: `Order #${item.order ?? 0}`,
        title: item.author,
        subtitle: `“${item.quote}”`,
        chips: [],
        metaLine: [item.role, item.company].filter(Boolean).join(' · '),
      };
    },
  },
};
