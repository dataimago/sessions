'use client';

import { PlatformNav } from '@dataimago/hub-chrome';

/** The header every dataimago site shares: the ai monogram button, the wordmark, the links. */
export function SiteHeader() {
  return (
    <PlatformNav
      navbarMark="sessions"
      brandLabel="Sessions home"
      aiMonogram={{ href: 'https://dataimago.ai', label: 'dataimago.ai, the parent platform' }}
      links={[
        { href: '/overview', label: 'Overview' },
        { href: '/find', label: 'Find' },
      ]}
      cta={null}
    />
  );
}
