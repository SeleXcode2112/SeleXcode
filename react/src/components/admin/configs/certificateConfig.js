import { experienceService } from '../../../services/portfolioService';
import { splitLines, toOrderNumber } from './helpers';

export const certificateConfig = {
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
};
