'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

// Google Analytics 4, shared with the main site (property "RRMaximiliano - GA4",
// stream rrmaximiliano.com), so visits here show up under /ed-policies/ paths.
// Runs only on www.rrmaximiliano.com: local dev and previews never send data.
// The app changes pages without reloading, so it sends one page_view per pathname;
// filter changes (URL params) are not new pages and are not counted.
// It respects the main site's choices, which live in the same origin's localStorage:
// ga-optout ("no thanks" on the notice, or ?notrack) and ga-consent.
const ID = 'G-5NH3LXQSF0';
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT',
  'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH',
];

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

const stored = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

function setup(): Gtag | null {
  const host = window.location.hostname;
  if (host !== 'www.rrmaximiliano.com' && host !== 'rrmaximiliano.com') return null;
  if (stored('ga-optout') === '1') return null;
  if (window.gtag) return window.gtag;
  window.dataLayer = window.dataLayer || [];
  const gtag: Gtag = function () {
    // gtag.js expects the arguments object itself, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'granted',
  });
  gtag('consent', 'default', { analytics_storage: 'denied', region: CONSENT_REGIONS });
  if (stored('ga-consent') === 'granted') gtag('consent', 'update', { analytics_storage: 'granted' });
  gtag('js', new Date());
  gtag('config', ID, { send_page_view: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ID}`;
  document.head.appendChild(script);
  return gtag;
}

export function Analytics() {
  const pathname = usePathname();
  useEffect(() => {
    const gtag = setup();
    if (!gtag) return;
    // Let the new page set its title first
    const t = window.setTimeout(() => {
      gtag('event', 'page_view', {
        page_location: window.location.href,
        page_title: document.title,
      });
    }, 50);
    return () => window.clearTimeout(t);
  }, [pathname]);
  return null;
}
