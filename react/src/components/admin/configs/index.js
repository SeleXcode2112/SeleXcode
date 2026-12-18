import { certificateConfig } from './certificateConfig';
import { contactInfoConfig } from './contactInfoConfig';
import { experienceConfig } from './experienceConfig';
import { projectConfig } from './projectConfig';
import { serviceConfig } from './serviceConfig';
import { skillConfig } from './skillConfig';
import { testimonialConfig } from './testimonialConfig';

export const ADMIN_RESOURCE_CONFIGS = {
  projects: projectConfig,
  services: serviceConfig,
  skills: skillConfig,
  experience: experienceConfig,
  certificates: certificateConfig,
  testimonials: testimonialConfig,
  contactInfo: contactInfoConfig,
};
