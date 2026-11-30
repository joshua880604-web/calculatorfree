import catalog from './catalog-data.json';
import { sitemapEntries } from './seo';
import { absoluteURL, siteConfig, type SiteConfig } from './site';

export const sitemapSections = ['calculators', 'guides', 'glossary', 'pages'] as const;
export type SitemapSection = typeof sitemapSections[number];

export function sitemapGroups(config: SiteConfig = siteConfig()) {
  const tools = new Set(catalog.filter(c => c.id !== 'real-estate')
    .map(c => absoluteURL(c.local_route, config)));
  const entries = sitemapEntries(config);
  const sectionFor = (url: string): SitemapSection => {
    if (tools.has(url)) return 'calculators';
    const path = new URL(url).pathname;
    if (path.startsWith('/guides/')) return 'guides';
    if (path.startsWith('/glossary/')) return 'glossary';
    return 'pages';
  };
  return sitemapSections.map(section => ({
    section,
    path: `/sitemap-${section}.xml`,
    entries: entries.filter(entry => sectionFor(entry.url) === section),
  }));
}

function xmlText(value: string) {
  return value.replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[char]!);
}

export function sitemapResponse(section: SitemapSection | 'index', config: SiteConfig = siteConfig()) {
  const groups = sitemapGroups(config);
  const declaration = '<?xml version="1.0" encoding="UTF-8"?>\n';
  const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
  const body = section === 'index'
    ? `<sitemapindex xmlns="${namespace}">\n${config.origin && config.indexable
      ? groups.map(group => `<sitemap><loc>${xmlText(absoluteURL(group.path, config)!)}</loc></sitemap>\n`).join('')
      : ''}</sitemapindex>\n`
    : `<urlset xmlns="${namespace}">\n${groups.find(group => group.section === section)!.entries.map(entry =>
      `<url><loc>${xmlText(entry.url)}</loc>${entry.lastModified
        ? `<lastmod>${xmlText(entry.lastModified)}</lastmod>` : ''}</url>\n`).join('')}</urlset>\n`;
  return new Response(declaration + body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
