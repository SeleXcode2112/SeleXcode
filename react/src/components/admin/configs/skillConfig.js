import { skillService } from '../../../services/portfolioService';
import { toOrderNumber } from './helpers';

export const skillConfig = {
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
};
