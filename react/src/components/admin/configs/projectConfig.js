import { projectService } from '../../../services/projectService';
import { splitCsv, toOrderNumber, toSlug } from './helpers';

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

export const projectConfig = {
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
};
