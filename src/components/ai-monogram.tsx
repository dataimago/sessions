import { navbarLogos } from '@dataimago/brand/navbar';

/**
 * The dataimago ai monogram, inlined from `@dataimago/brand` so its ink follows `currentColor`
 * and its own hover (a small lift and the monogram red, off under reduced motion) works. Always
 * decorative here: the name beside it is the accessible one, so the mark is hidden from
 * assistive technology and its <title>, which browsers show as a tooltip, is removed.
 */
const mark = navbarLogos['ai-monogram'].replace(/<\?xml[^>]*\?>\s*/, '').replace(/<title>[^<]*<\/title>/, '');

export function AiMonogram({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`monogram ${className}`} dangerouslySetInnerHTML={{ __html: mark }} />;
}
