import { projectsList } from '../data/projectsData';
import { servicesCatalog } from '../data/servicesData';
import { technicalSkillCategories } from '../data/skillsPageData';

/**
 * Merge DB project records with rich local case-study metadata when slugs match,
 * while guaranteeing every DB-created project has valid categories and display fields.
 */
export function normalizeProjects(rawProjects = []) {
  const localBySlug = new Map(
    projectsList.map((item) => [String(item.slug || '').toLowerCase(), item])
  );

  return [...rawProjects]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((project, idx) => {
      const slugKey = String(project.slug || '').toLowerCase();
      const localMatch = localBySlug.get(slugKey) || {};
      const primaryCategory =
        project.primaryCategory || project.category || localMatch.primaryCategory || 'Full-Stack Development';

      const categories =
        Array.isArray(project.categories) && project.categories.length > 0
          ? project.categories
          : localMatch.categories?.length
            ? localMatch.categories
            : [primaryCategory];

      return {
        ...localMatch,
        ...project,
        number: project.number || String(idx + 1).padStart(2, '0'),
        primaryCategory,
        categories,
        techStack: Array.isArray(project.techStack)
          ? project.techStack
          : localMatch.techStack || [],
      };
    });
}

/**
 * Normalize DB service records to match both ServiceCard and ServiceDetailModal shapes.
 */
export function normalizeServices(rawServices = []) {
  const localByTitle = new Map(
    servicesCatalog.map((item) => [item.title.toLowerCase(), item])
  );

  return [...rawServices]
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((service, idx) => {
      const localMatch = localByTitle.get(String(service.title || '').toLowerCase()) || {};
      const deliverables =
        Array.isArray(service.features) && service.features.length > 0
          ? service.features
          : service.deliverables || localMatch.deliverables || [];

      return {
        ...localMatch,
        ...service,
        id: service._id || service.id || `service-${idx + 1}`,
        number: service.number || String(idx + 1).padStart(2, '0'),
        shortDescription:
          service.description || service.shortDescription || localMatch.shortDescription || '',
        overview: service.overview || localMatch.overview || service.description || '',
        idealFor: service.idealFor || localMatch.idealFor || '',
        deliverables,
      };
    });
}

const DB_TO_PAGE_SKILL_KEY = {
  Frontend: 'Frontend',
  Backend: 'Backend',
  Database: 'Database',
  'UI/UX': 'UI/UX',
  'DevOps & Tools': 'DevOps',
  Other: 'Other',
};

/**
 * Map flat MongoDB skills into the structured TechnicalSkillsGrid category cards.
 */
export function buildTechnicalSkillCategories(dbSkills = []) {
  if (!Array.isArray(dbSkills) || dbSkills.length === 0) {
    return technicalSkillCategories;
  }

  const groupedTags = new Map();
  const sorted = [...dbSkills].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  for (const skill of sorted) {
    const key = DB_TO_PAGE_SKILL_KEY[skill.category] || 'Other';
    if (!groupedTags.has(key)) groupedTags.set(key, []);
    groupedTags.get(key).push(skill.name);
  }

  const mapped = technicalSkillCategories
    .map((cat) => {
      const dbTags = groupedTags.get(cat.key);
      if (!dbTags || dbTags.length === 0) return null;
      return {
        ...cat,
        tags: dbTags,
      };
    })
    .filter(Boolean);

  if (groupedTags.has('Other')) {
    mapped.push({
      number: String(mapped.length + 1).padStart(2, '0'),
      key: 'Other',
      title: 'Additional Skills',
      description: 'Supporting engineering tools, concepts, and workflow practices.',
      icon: 'layout',
      tags: groupedTags.get('Other'),
    });
  }

  return mapped.length > 0 ? mapped : technicalSkillCategories;
}
