'use client';

import { CopulaFooter } from '@dataimago/hub-chrome';

/**
 * The footer every dataimago site shares: "sessions is dataimago". The shared header hides its
 * links on phones, so Overview and Find are repeated here.
 */
export function SiteFooter() {
  return (
    <CopulaFooter
      property="sessions"
      propertyLabel="Sessions"
      linksLabel="Site"
      links={[
        { href: '/overview', label: 'Overview' },
        { href: '/find', label: 'Find' },
        { href: '/overview#agents', label: 'For AI agents' },
      ]}
    />
  );
}
