/**
 * Lightweight client-side Amazon region router for Ember & Ink.
 * Routes every Amazon affiliate link to the visitor's local storefront:
 *   - India (default)  -> www.amazon.in (with Indian tag)
 *   - US / Canada      -> www.amazon.com (with US tag if configured)
 *   - UK / Europe      -> www.amazon.co.uk (with EU tag if configured)
 */
(function () {
  function detectRegion() {
    try {
      const saved = localStorage.getItem('ember-ink-region');
      if (saved === 'in' || saved === 'us' || saved === 'eu') return saved;
    } catch {}

    const tz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '').toLowerCase();
    const lang = (navigator.language || '').toLowerCase();

    if (tz.includes('kolkata') || tz.includes('calcutta') || tz.includes('india') || lang.endsWith('-in')) {
      return 'in';
    }
    if (
      tz.startsWith('europe/') ||
      lang.endsWith('-gb') ||
      lang.endsWith('-de') ||
      lang.endsWith('-fr') ||
      lang.endsWith('-es') ||
      lang.endsWith('-it') ||
      lang.endsWith('-nl')
    ) {
      return 'eu';
    }
    if (tz.startsWith('america/') || lang.endsWith('-us') || lang.endsWith('-ca')) {
      return 'us';
    }
    return 'in';
  }

  function rewriteAmazonLinks() {
    const meta = document.querySelector('meta[name="ember-amazon-config"]');
    if (!meta) return;

    const tagUs = meta.getAttribute('data-tag-us') || '';
    const tagEu = meta.getAttribute('data-tag-eu') || '';

    const region = detectRegion();
    if (region === 'in') return; // Links are already built for amazon.in

    const targetHost = region === 'us' ? 'www.amazon.com' : 'www.amazon.co.uk';
    const targetTag = region === 'us' ? tagUs : tagEu;

    const links = document.querySelectorAll('a[href*="amazon."]');
    links.forEach((a) => {
      try {
        const url = new URL(a.href);
        if (!/(^|\.)amazon\.[a-z.]+$/i.test(url.hostname)) return;
        // Skip privacy/help links
        if (url.pathname.includes('/gp/help/')) return;
        url.hostname = targetHost;
        if (targetTag) {
          url.searchParams.set('tag', targetTag);
        } else {
          url.searchParams.delete('tag');
        }
        a.href = url.toString();
      } catch {}
    });
  }

  document.addEventListener('astro:page-load', rewriteAmazonLinks);
  if (document.readyState !== 'loading') rewriteAmazonLinks();
})();
