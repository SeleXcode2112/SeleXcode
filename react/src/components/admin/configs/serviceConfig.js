import { serviceItemService } from '../../../services/portfolioService';
import { splitLines, toOrderNumber } from './helpers';

export const serviceConfig = {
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
};
