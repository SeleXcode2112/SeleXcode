import { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Contact,
  Cpu,
  FileText,
  FolderKanban,
  Layers,
  Mail,
  MessageSquareQuote,
  RefreshCw,
} from 'lucide-react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { CvManagerPanel } from '../components/admin/CvManagerPanel';
import { MessagesInboxPanel } from '../components/admin/MessagesInboxPanel';
import { ResourceManagerPanel } from '../components/admin/ResourceManagerPanel';
import { ADMIN_RESOURCE_CONFIGS } from '../components/admin/configs';
import { Loader } from '../components/common/Loader';
import { TiltCard } from '../components/common/TiltCard';
import { MatrixGrid } from '../components/common/MatrixGrid';
import { projectService } from '../services/projectService';
import { messageService } from '../services/messageService';
import {
  experienceService,
  serviceItemService,
  skillService,
  testimonialService,
} from '../services/portfolioService';
import { useContactInfo } from '../context/ContactInfoContext';
import { useResume } from '../context/ResumeContext';

const WORKSPACE_TABS = [
  { key: 'messages', label: 'Inbox', icon: Mail },
  { key: 'projects', label: 'Projects', icon: FolderKanban },
  { key: 'services', label: 'Services', icon: Layers },
  { key: 'skills', label: 'Skills', icon: Cpu },
  { key: 'experience', label: 'Experience', icon: Briefcase },
  { key: 'certificates', label: 'Certificates', icon: Award },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { key: 'contactInfo', label: 'Contact Info', icon: Contact },
  { key: 'cv', label: 'Resume / CV', icon: FileText },
];

export function AdminDashboardPage() {
  const initialMessages = messageService.getCached();
  const [messages, setMessages] = useState(() => initialMessages || []);
  const [projects, setProjects] = useState(() => projectService.getCachedList() || []);
  const [services, setServices] = useState(() => serviceItemService.list.getCached() || []);
  const [skills, setSkills] = useState(() => skillService.list.getCached() || []);
  const [experience, setExperience] = useState(() => experienceService.list.getCached() || []);
  const [testimonials, setTestimonials] = useState(
    () => testimonialService.list.getCached() || []
  );
  const {
    dbItems: contactInfoItems,
    setDbItems: setContactInfoItems,
    refresh: refreshContactInfo,
    seedDefaults: seedDefaultContactInfo,
  } = useContactInfo();
  const { refresh: refreshResume } = useResume();
  const [seedingContact, setSeedingContact] = useState(false);
  const [loading, setLoading] = useState(() => initialMessages === null);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('messages');
  const [projectsFullLoaded, setProjectsFullLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    // Prioritize Inbox messages so dashboard renders immediately without waiting on heavy media tabs
    messageService
      .list()
      .then((res) => {
        if (active && Array.isArray(res?.data)) {
          setMessages(res.data);
        }
      })
      .catch(() => {
        if (active && !initialMessages) {
          setError('Unable to load inbox messages right now. Please refresh and try again.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    // Hydrate secondary collections progressively in parallel (reusing SWR caches where present)
    Promise.allSettled([
      projectService.list().then((res) => {
        if (active && Array.isArray(res?.data)) setProjects(res.data);
      }),
      serviceItemService.list().then((res) => {
        if (active && Array.isArray(res?.data)) setServices(res.data);
      }),
      skillService.list().then((res) => {
        if (active && Array.isArray(res?.data)) setSkills(res.data);
      }),
      experienceService.list().then((res) => {
        if (active && Array.isArray(res?.data)) setExperience(res.data);
      }),
      testimonialService.list().then((res) => {
        if (active && Array.isArray(res?.data)) setTestimonials(res.data);
      }),
    ]);

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Only fetch heavy mobile screenshots when Projects tab is opened
  useEffect(() => {
    if (activeTab !== 'projects' || projectsFullLoaded) return undefined;
    let active = true;
    projectService
      .list({ includeMobile: 'true' })
      .then((res) => {
        if (active && Array.isArray(res?.data)) {
          setProjects(res.data);
          setProjectsFullLoaded(true);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [activeTab, projectsFullLoaded]);

  async function handleRefresh() {
    setRefreshing(true);
    setError('');
    const results = await Promise.allSettled([
      messageService.list(),
      projectService.list(activeTab === 'projects' ? { includeMobile: 'true' } : {}),
      serviceItemService.list(),
      skillService.list(),
      experienceService.list(),
      testimonialService.list(),
      refreshContactInfo(),
      refreshResume(),
    ]);
    const [msgRes, projRes, svcRes, skillRes, expRes, testRes] = results;
    if (msgRes.status === 'fulfilled' && Array.isArray(msgRes.value?.data)) setMessages(msgRes.value.data);
    if (projRes.status === 'fulfilled' && Array.isArray(projRes.value?.data)) setProjects(projRes.value.data);
    if (svcRes.status === 'fulfilled' && Array.isArray(svcRes.value?.data)) setServices(svcRes.value.data);
    if (skillRes.status === 'fulfilled' && Array.isArray(skillRes.value?.data)) setSkills(skillRes.value.data);
    if (expRes.status === 'fulfilled' && Array.isArray(expRes.value?.data)) setExperience(expRes.value.data);
    if (testRes.status === 'fulfilled' && Array.isArray(testRes.value?.data)) setTestimonials(testRes.value.data);
    if (results.every((r) => r.status === 'rejected')) {
      setError('Unable to load dashboard data right now. Please refresh and try again.');
    }
    setRefreshing(false);
  }

  async function handleSeedDefaultContactInfo() {
    setSeedingContact(true);
    setError('');
    try {
      await seedDefaultContactInfo();
    } catch (err) {
      setError(err.message || 'Failed to import default contact information.');
    } finally {
      setSeedingContact(false);
    }
  }

  const unreadCount = messages.filter((m) => (m.status || 'new') === 'new').length;

  const timelineItems = experience.filter((item) => item.type !== 'certification');
  const certificateItems = experience.filter((item) => item.type === 'certification');

  function makeExperienceSubsetUpdater(predicate) {
    return (updater) => {
      setExperience((prev) => {
        const current = prev.filter(predicate);
        const others = prev.filter((item) => !predicate(item));
        const next = typeof updater === 'function' ? updater(current) : updater;
        return [...next, ...others];
      });
    };
  }

  const collections = {
    messages: { items: messages, setItems: setMessages },
    projects: { items: projects, setItems: setProjects },
    services: { items: services, setItems: setServices },
    skills: { items: skills, setItems: setSkills },
    experience: {
      items: timelineItems,
      setItems: makeExperienceSubsetUpdater((item) => item.type !== 'certification'),
    },
    certificates: {
      items: certificateItems,
      setItems: makeExperienceSubsetUpdater((item) => item.type === 'certification'),
    },
    testimonials: { items: testimonials, setItems: setTestimonials },
    contactInfo: { items: contactInfoItems, setItems: setContactInfoItems },
  };

  const overviewStats = [
    { key: 'projects', label: 'Projects', count: projects.length, accent: 'text-brand' },
    { key: 'services', label: 'Services', count: services.length, accent: 'text-white' },
    { key: 'skills', label: 'Skills', count: skills.length, accent: 'text-white' },
    { key: 'certificates', label: 'Certificates', count: certificateItems.length, accent: 'text-white' },
    {
      key: 'messages',
      label: unreadCount > 0 ? `Unread (${unreadCount})` : 'Messages',
      count: messages.length,
      accent: unreadCount > 0 ? 'text-orange-400' : 'text-white',
      highlight: unreadCount > 0,
    },
  ];

  const activeConfig = ADMIN_RESOURCE_CONFIGS[activeTab];
  const activeCollection = collections[activeTab];

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            SeleXcode Control Center
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            Portfolio Content &amp; Inbox
          </h1>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="inline-flex items-center gap-2 rounded-xl border border-zinc-800 bg-surface px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:border-brand/60 hover:text-white disabled:opacity-60"
        >
          <RefreshCw className={`h-3.5 w-3.5 text-brand ${refreshing ? 'animate-spin' : ''}`} />
          <span>{refreshing ? 'Syncing...' : 'Refresh Data'}</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-rose-500/35 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          {error}
        </div>
      )}

      {loading ? (
        <Loader size="sm" label="Loading dashboard" />
      ) : (
        <>
          <MatrixGrid
            items={overviewStats}
            variant="stats"
            className="mt-6"
            renderItem={(stat) => (
              <TiltCard
                key={stat.key}
                maxTilt={4}
                className={`h-full w-full rounded-2xl border p-5 ${
                  stat.highlight
                    ? 'border-brand/40 bg-surface'
                    : 'border-zinc-800/90 bg-surface'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveTab(stat.key)}
                  className="relative z-10 w-full text-left"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {stat.label}
                  </p>
                  <p className={`mt-2 text-3xl font-extrabold ${stat.accent}`}>{stat.count}</p>
                </button>
              </TiltCard>
            )}
          />

          {/* Workspace Navigation Tabs */}
          <div
            className="-mx-4 mt-7 flex gap-2 overflow-x-auto border-b border-zinc-800/80 px-4 pb-3 sm:mx-0 sm:mt-8 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-4"
            role="tablist"
            aria-label="Admin resource sections"
          >
            {WORKSPACE_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.key;
              const count = collections[tab.key]?.items.length;

              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTab(tab.key);
                    setError('');
                  }}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
                    isSelected
                      ? 'bg-brand text-white shadow-md shadow-brand/25'
                      : 'border border-zinc-800 bg-surface text-zinc-300 hover:border-brand/50 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{count !== undefined ? `${tab.label} (${count})` : tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'messages' ? (
            <MessagesInboxPanel
              messages={messages}
              onMessagesChange={setMessages}
              onError={setError}
            />
          ) : activeTab === 'cv' ? (
            <CvManagerPanel onError={setError} />
          ) : (
            activeConfig && (
              <>
                {activeTab === 'contactInfo' && contactInfoItems.length === 0 && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand/30 bg-surface px-5 py-4">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Load Default Contact Information
                      </p>
                      <p className="text-xs text-muted">
                        Import Email, Location, GitHub, LinkedIn, and Availability into the database so you can update them anytime, or add new entries below.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSeedDefaultContactInfo}
                      disabled={seedingContact}
                      className="rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-bright disabled:opacity-60"
                    >
                      {seedingContact ? 'Importing...' : 'Load Defaults'}
                    </button>
                  </div>
                )}
                <ResourceManagerPanel
                  key={activeConfig.key}
                  config={activeConfig}
                  items={activeCollection.items}
                  onItemsChange={activeCollection.setItems}
                  onError={setError}
                />
              </>
            )
          )}
        </>
      )}
    </AdminLayout>
  );
}
