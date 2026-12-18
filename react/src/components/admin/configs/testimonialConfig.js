import { testimonialService } from '../../../services/portfolioService';
import { toOrderNumber } from './helpers';

export const testimonialConfig = {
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
      label: 'Author Picture (optional)',
      type: 'image',
      uploadLabel: 'Upload Photo',
      placeholder: 'https://... or upload portrait photo',
      emptyHint: 'Optional client or mentor portrait photo.',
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
      avatarUrl: item.avatarUrl || '',
      chips: [],
      metaLine: [item.role, item.company].filter(Boolean).join(' · '),
    };
  },
};
