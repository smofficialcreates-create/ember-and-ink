import { SITE } from './site';

/**
 * Builds a tracked Pinterest destination URL with standard UTM parameters
 * so Google Analytics / Cloudflare Analytics can attribute outbound clicks
 * to specific book reviews and campaigns.
 */
export function buildPinterestUrl(slug: string, campaignPrefix = 'book_review'): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  const base = `${SITE.url}/blog/${cleanSlug}/`;
  const params = new URLSearchParams({
    utm_source: 'Pinterest',
    utm_medium: 'organic',
    utm_campaign: `${campaignPrefix}_${cleanSlug}`,
  });
  return `${base}?${params.toString()}`;
}

/**
 * Builds a tracked Pinterest URL for any site path (e.g., `/free-tracker/`, `/sanctuary/`).
 */
export function buildPinterestPathUrl(path: string, campaign = 'sanctuary_cta'): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const normalized = cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
  const params = new URLSearchParams({
    utm_source: 'Pinterest',
    utm_medium: 'organic',
    utm_campaign: campaign,
  });
  return `${SITE.url}${normalized}?${params.toString()}`;
}
