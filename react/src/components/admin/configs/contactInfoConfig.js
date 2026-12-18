import { contactInfoService } from '../../../services/portfolioService';
import { toOrderNumber } from './helpers';

const TYPE_OPTIONS = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone / WhatsApp' },
  { value: 'location', label: 'Location' },
  { value: 'availability', label: 'Availability / Collaboration' },
  { value: 'github', label: 'GitHub' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'website', label: 'Website / Social Link' },
  { value: 'cv', label: 'Resume / CV (PDF)' },
  { value: 'other', label: 'Other Contact Channel' },
];

const TYPE_LABELS = Object.fromEntries(TYPE_OPTIONS.map((opt) => [opt.value, opt.label]));

function resolveDefaultHref(type, value, href) {
  const trimmedHref = href.trim();
  if (trimmedHref) return trimmedHref;
  if (type === 'email' && value) return `mailto:${value}`;
  if (type === 'phone' && value) return `tel:${value.replace(/[^\d+]/g, '')}`;
  return '';
}

export const contactInfoConfig = {
  key: 'contactInfo',
  label: 'Contact Info',
  singular: 'Contact Info',
  service: contactInfoService,
  emptyHint:
    'No contact info stored in the database yet. Add an item or import the current defaults to edit them.',
  searchFields: ['type', 'label', 'value', 'subtitle'],
  fields: [
    {
      name: 'type',
      label: 'Contact Type',
      type: 'select',
      options: TYPE_OPTIONS,
    },
    {
      name: 'label',
      label: 'Title / Label',
      type: 'text',
      placeholder: 'e.g. Email, Phone, Location, Telegram',
      required: true,
    },
    {
      name: 'value',
      label: 'Contact Value',
      type: 'text',
      placeholder: 'e.g. selexcodeinfo@gmail.com or +251 9...',
      required: true,
    },
    {
      name: 'href',
      label: 'Action Link / URL (optional)',
      type: 'text',
      placeholder: 'mailto:..., tel:..., or https://...',
    },
    {
      name: 'cvUpload',
      label: 'Upload CV PDF (max 6 MB, or paste URL in Action Link above)',
      type: 'pdf-upload',
      defaultTitle: 'Resume / CV',
      showWhen: (values) => values.type === 'cv',
    },
    {
      name: 'subtitle',
      label: 'Short Note / Description (optional)',
      type: 'text',
      placeholder: 'e.g. Open to remote collaboration across time zones.',
    },
    {
      name: 'order',
      label: 'Display Order',
      type: 'number',
      placeholder: '1',
    },
  ],
  defaultValues: {
    type: 'email',
    label: '',
    value: '',
    href: '',
    subtitle: '',
    order: 0,
  },
  toFormValues(item) {
    return {
      type: item.type || 'other',
      label: item.label || '',
      value: item.value || '',
      href: item.href || '',
      subtitle: item.subtitle || '',
      order: item.order ?? 0,
    };
  },
  toPayload(values) {
    const cleanValue = values.value.trim();
    return {
      type: values.type || 'other',
      label: values.label.trim(),
      value: cleanValue,
      href: resolveDefaultHref(values.type, cleanValue, values.href || ''),
      subtitle: (values.subtitle || '').trim(),
      order: toOrderNumber(values.order),
    };
  },
  getCardSummary(item) {
    const isDataHref = Boolean(item.href && item.href.startsWith('data:'));
    return {
      badge: TYPE_LABELS[item.type] || 'Contact',
      secondaryBadge: `Order #${item.order ?? 0}`,
      title: item.label,
      subtitle: item.value,
      chips: isDataHref ? ['Uploaded PDF'] : item.href ? [item.href] : [],
      metaLine: item.subtitle || '',
    };
  },
};
