/**
 * Central site identity. Change the name, URL, or tagline here once and
 * every page, meta tag, and footer picks it up.
 */
export const SITE = {
  name: 'Ember & Ink',
  shortName: 'Ember & Ink',
  url: 'https://ember-and-ink.sm-officialcreates.workers.dev',
  tagline: 'A warm literary corner for self-help & fantasy romance readers.',
  description:
    'Ember & Ink is a soft, literary book blog for readers who love self-help that feels human and fantasy romance that lingers. Honest reviews, quiet essays, and carefully chosen reading lists.',
  locale: 'en_US',
  ogImage: '/og-default.svg',
  email: 'hello@emberandink.com',
  amazonDisclosure:
    'As an Amazon Associate, Ember & Ink earns from qualifying purchases. Links marked with the Amazon logo support the site at no extra cost to you.',
} as const;

/**
 * Primary navigation.
 * `highlight: true` renders the item as an accent chip in the header
 * (used for the two flagship shelves: Self-Help and Fantasy Romance).
 */
export const NAV: ReadonlyArray<{
  label: string;
  href: string;
  highlight?: boolean;
}> = [
  { label: 'Sanctuary', href: '/sanctuary/', highlight: true },
  { label: 'Free Tracker', href: '/free-tracker/', highlight: true },
  { label: 'Resources', href: '/resources/' },
  { label: 'Reviews', href: '/reviews/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Self-Help', href: '/categories/self-help/' },
  { label: 'Fantasy Romance', href: '/categories/fantasy-romance/' },
  { label: 'About', href: '/about/' },
];
