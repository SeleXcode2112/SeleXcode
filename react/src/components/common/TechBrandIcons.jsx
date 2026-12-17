import {
  Activity,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Server,
  Settings,
  Terminal,
  Workflow,
} from 'lucide-react';

function ReactMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NextMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8.5 16V8l7.8 9.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15.5 8v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function NodeMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z" strokeLinejoin="round" />
      <path d="M9.5 14.5v-5l5 5v-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DockerMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M3 13.5h15.5c1.5 0 2.7-.8 3-2.2-.9-.5-2-.4-2.7.2-.2-1.1-.9-2-1.8-2.5-.7.8-.9 1.9-.6 2.9H3v1.6Z" strokeLinejoin="round" />
      <rect x="5" y="9.5" width="2.5" height="2.3" />
      <rect x="8.5" y="9.5" width="2.5" height="2.3" />
      <rect x="12" y="9.5" width="2.5" height="2.3" />
      <rect x="8.5" y="6.3" width="2.5" height="2.3" />
      <rect x="12" y="6.3" width="2.5" height="2.3" />
      <path d="M3 13.5c.3 3.7 3.2 6 7.5 6 4.5 0 7.7-2.2 8.7-6" strokeLinecap="round" />
    </svg>
  );
}

function MongoMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M12 2.5c3.5 3.6 5 6.9 5 10.2 0 3.2-2.1 5.9-5 7.8-2.9-1.9-5-4.6-5-7.8 0-3.3 1.5-6.6 5-10.2Z" strokeLinejoin="round" />
      <path d="M12 8v13.5" strokeLinecap="round" />
    </svg>
  );
}

function PostgresMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6.5" rx="6.5" ry="3" />
      <path d="M5.5 6.5v10c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3v-10" />
      <path d="M5.5 11.5c0 1.7 2.9 3 6.5 3s6.5-1.3 6.5-3" />
    </svg>
  );
}

function TailwindMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M6.5 10c1-3.3 3.2-4.7 6-4.7 3.5 0 4.3 2.5 6 2.9 1.1.3 2.1-.1 3-1-.9 3.3-3.1 4.7-5.9 4.7-3.5 0-4.3-2.5-6.1-2.9-1.1-.3-2.1.1-3 1Z" strokeLinejoin="round" />
      <path d="M2.5 16c1-3.3 3.2-4.7 6-4.7 3.5 0 4.3 2.5 6 2.9 1.1.3 2.1-.1 3-1-.9 3.3-3.1 4.7-5.9 4.7-3.5 0-4.3-2.5-6.1-2.9-1.1-.3-2.1.1-3 1Z" strokeLinejoin="round" />
    </svg>
  );
}

function JsMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M10.5 10v5.2c0 1.2-.7 1.8-1.8 1.8-.6 0-1.1-.2-1.5-.6" strokeLinecap="round" />
      <path d="M16.8 11c-.4-.6-1-.9-1.8-.9-1 0-1.7.6-1.7 1.4 0 1 .9 1.3 1.9 1.7 1.1.4 1.9.9 1.9 2 0 1.1-.9 1.8-2.2 1.8-1 0-1.8-.4-2.3-1.1" strokeLinecap="round" />
    </svg>
  );
}

function NestMark({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <path d="M12 3c4.8 0 8.5 3.6 8.5 8.5 0 5.3-4.2 9.5-9.5 9.5-3.6 0-6.5-2-7.5-5 1.8 1.4 4.2 1.7 6.3.7 2.5-1.2 4-3.8 3.6-6.6-.4-2.5-2.3-4.3-4.8-4.7 1-.9 2.2-2.4 3.4-2.4Z" strokeLinejoin="round" />
    </svg>
  );
}

const TECH_ICON_MAP = {
  HTML: Code2,
  CSS: Layers,
  Bootstrap: Layers,
  'Tailwind CSS': TailwindMark,
  JavaScript: JsMark,
  React: ReactMark,
  'Next.js': NextMark,
  JSX: Code2,
  jQuery: Code2,
  JSON: Code2,
  'Node.js': NodeMark,
  Express: Server,
  NestJS: NestMark,
  'REST API': Globe,
  API: Globe,
  Authentication: KeyRound,
  'Server-side Programming': Cpu,
  'Application Logic': Cpu,
  PHP: Server,
  Java: Cpu,
  PostgreSQL: PostgresMark,
  MongoDB: MongoMark,
  MySQL: Database,
  SQL: Database,
  'Database Design': Database,
  'Git & GitHub': GitBranch,
  Linux: Terminal,
  Docker: DockerMark,
  'CI/CD Pipelines': Workflow,
  'GitHub Actions': Workflow,
  'Cloud Deployment': Cloud,
  'Server Management': HardDrive,
  Nginx: Server,
  'Environment Configuration': Settings,
  Monitoring: Activity,
};

export function TechIcon({ name, className = 'h-5 w-5' }) {
  const Icon = TECH_ICON_MAP[name] || Code2;
  return <Icon className={className} />;
}
