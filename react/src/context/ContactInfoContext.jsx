import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { contactInfoService } from '../services/portfolioService';

const DEFAULT_CONTACT_ITEMS = [
  {
    _id: 'default-email',
    type: 'email',
    label: 'Email',
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    subtitle: 'Direct email for project inquiries and collaborations.',
    order: 1,
  },
  {
    _id: 'default-phone',
    type: 'phone',
    label: 'Phone',
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone}`,
    subtitle: 'Available for direct calls and quick inquiries.',
    order: 2,
  },
  {
    _id: 'default-location',
    type: 'location',
    label: 'Location',
    value: siteConfig.location,
    href: '',
    subtitle: 'Open to remote collaboration across time zones.',
    order: 3,
  },
  {
    _id: 'default-github',
    type: 'github',
    label: 'GitHub',
    value: '@SeleXcode2112',
    href: siteConfig.socials.github,
    subtitle: 'Explore repositories, full-stack codebases, and ongoing engineering builds.',
    order: 4,
  },
  {
    _id: 'default-linkedin',
    type: 'linkedin',
    label: 'LinkedIn',
    value: 'in/selexcode2112',
    href: siteConfig.socials.linkedin,
    subtitle: 'Connect professionally for software engineering roles and project collaborations.',
    order: 5,
  },
  {
    _id: 'default-availability',
    type: 'availability',
    label: 'Project Collaboration',
    value: siteConfig.availability,
    href: '',
    subtitle: 'Web apps, REST APIs, databases & DevOps.',
    order: 6,
  },
];

function sortByOrder(list) {
  return [...list].sort((a, b) => {
    const orderDiff = (Number(a.order) || 0) - (Number(b.order) || 0);
    if (orderDiff !== 0) return orderDiff;
    return new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
  });
}

function buildContactSummary(items) {
  const emailItem = items.find((i) => i.type === 'email');
  const phoneItem = items.find((i) => i.type === 'phone');
  const locationItem = items.find((i) => i.type === 'location');
  const availabilityItem = items.find((i) => i.type === 'availability');
  const githubItem = items.find((i) => i.type === 'github');
  const linkedinItem = items.find((i) => i.type === 'linkedin');

  const email = emailItem?.value || siteConfig.email;
  const phone = phoneItem?.value || siteConfig.phone;
  const phoneHref =
    phoneItem?.href || (phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '');

  return {
    email,
    emailHref: emailItem?.href || `mailto:${email}`,
    phone,
    phoneHref,
    location: locationItem?.value || siteConfig.location,
    availability: availabilityItem?.value || siteConfig.availability,
    github: githubItem?.href || siteConfig.socials.github,
    githubHandle: githubItem?.value || '@SeleXcode2112',
    linkedin: linkedinItem?.href || siteConfig.socials.linkedin,
    linkedinHandle: linkedinItem?.value || 'in/selexcode2112',
  };
}

const ContactInfoContext = createContext(null);

export function ContactInfoProvider({ children }) {
  const [dbItems, setDbItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const res = await contactInfoService.list();
      const rows = Array.isArray(res?.data)
        ? sortByOrder(res.data.filter((item) => item.type !== 'cv'))
        : [];
      setDbItems(rows);
      return rows;
    } catch {
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    contactInfoService
      .list()
      .then((res) => {
        if (!active) return;
        const rows = Array.isArray(res?.data)
          ? sortByOrder(res.data.filter((item) => item.type !== 'cv'))
          : [];
        setDbItems(rows);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const seedDefaults = useCallback(async () => {
    const created = await Promise.all(
      DEFAULT_CONTACT_ITEMS.map((item) =>
        contactInfoService
          .create({
            type: item.type,
            label: item.label,
            value: item.value,
            href: item.href,
            subtitle: item.subtitle,
            order: item.order,
          })
          .then((res) => res.data)
      )
    );
    const sorted = sortByOrder(created.filter(Boolean));
    setDbItems(sorted);
    return sorted;
  }, []);

  const items = useMemo(
    () => (dbItems.length > 0 ? sortByOrder(dbItems) : DEFAULT_CONTACT_ITEMS),
    [dbItems]
  );

  const summary = useMemo(() => buildContactSummary(items), [items]);

  return (
    <ContactInfoContext.Provider
      value={{
        dbItems,
        setDbItems,
        items,
        summary,
        loading,
        refresh,
        seedDefaults,
      }}
    >
      {children}
    </ContactInfoContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useContactInfo() {
  const ctx = useContext(ContactInfoContext);
  if (!ctx) {
    throw new Error('useContactInfo must be used inside ContactInfoProvider');
  }
  return ctx;
}
