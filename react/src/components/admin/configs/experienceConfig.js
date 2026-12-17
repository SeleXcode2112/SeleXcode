import { experienceService } from '../../../services/portfolioService';
import { splitLines, toOrderNumber } from './helpers';

export const experienceConfig = {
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
};
