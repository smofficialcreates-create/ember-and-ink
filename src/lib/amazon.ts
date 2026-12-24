import { SITE } from './site';
import {
  PUBLIC_AMAZON_ASSOCIATE_TAG,
  PUBLIC_AMAZON_DOMAIN,
  PUBLIC_AMAZON_TAG_US,
  PUBLIC_AMAZON_TAG_EU,
} from 'astro:env/client';

/**
 * Resolved Amazon Associates tags & default marketplace.
 * `shubhstor0de4-21` is registered on Amazon India (www.amazon.in).
 * Optional US (-20) and EU/UK tags can be added in Cloudflare env vars
 * (`PUBLIC_AMAZON_TAG_US`, `PUBLIC_AMAZON_TAG_EU`) to monetize global traffic.
 */
export const AMAZON_TAG_IN = PUBLIC_AMAZON_ASSOCIATE_TAG || 'shubhstor0de4-21';
export const AMAZON_DEFAULT_DOMAIN = PUBLIC_AMAZON_DOMAIN || 'www.amazon.in';
export const AMAZON_TAG_US = PUBLIC_AMAZON_TAG_US || '';
export const AMAZON_TAG_EU = PUBLIC_AMAZON_TAG_EU || '';

/**
 * Extracts a clean book search query from an Amazon URL (or returns undefined).
 */
export function extractAmazonQuery(rawUrl: string | undefined): string | undefined {
  if (!rawUrl) return undefined;
  try {
    const url = new URL(rawUrl);
    if (!/(^|\.)amazon\.[a-z.]+$/i.test(url.hostname)) return undefined;
    return url.searchParams.get('k') || undefined;
  } catch {
    return undefined;
  }
}

/**
 * Rewrites any Amazon URL to the configured default marketplace (`www.amazon.in`)
 * and guarantees our affiliate tag is attached. Non-Amazon URLs are unchanged.
 */
export function withAmazonTag(rawUrl: string | undefined): string | undefined {
  if (!rawUrl) return undefined;
  try {
    const url = new URL(rawUrl);
    if (!/(^|\.)amazon\.[a-z.]+$/i.test(url.hostname)) return rawUrl;

    // Normalize legacy amazon.com links to the active marketplace (amazon.in)
    if (/^www\.amazon\.com$/i.test(url.hostname) || /^amazon\.com$/i.test(url.hostname)) {
      url.hostname = AMAZON_DEFAULT_DOMAIN;
    }

    url.searchParams.set('tag', AMAZON_TAG_IN);
    return url.toString();
  } catch {
    return rawUrl;
  }
}

/**
 * Builds an Amazon search URL for a given book title and region ('in' | 'us' | 'eu').
 */
export function buildAmazonSearchUrl(query: string, region: 'in' | 'us' | 'eu' = 'in'): string {
  const encoded = encodeURIComponent(query.trim());
  if (region === 'us') {
    const tagParam = AMAZON_TAG_US ? `&tag=${encodeURIComponent(AMAZON_TAG_US)}` : '';
    return `https://www.amazon.com/s?k=${encoded}${tagParam}`;
  }
  if (region === 'eu') {
    const tagParam = AMAZON_TAG_EU ? `&tag=${encodeURIComponent(AMAZON_TAG_EU)}` : '';
    return `https://www.amazon.co.uk/s?k=${encoded}${tagParam}`;
  }
  return `https://www.amazon.in/s?k=${encoded}&tag=${encodeURIComponent(AMAZON_TAG_IN)}`;
}

/** The disclosure string shown near affiliate CTAs across the site. */
export const affiliateDisclosure = SITE.amazonDisclosure;
